/* The name in the corner is carbon black on light backgrounds and turns platinum when whatever is behind it is dark. */
const PAGE = brightness(239, 239, 239); // the page itself is platinum
const pictures = new Map(); // background image url -> its pixels, for reading colours

function picture(url, loaded) {
  if (!pictures.has(url)) {
    pictures.set(url, null);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 320;
      canvas.height = Math.round(320 * img.naturalHeight / img.naturalWidth) || 200;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      pictures.set(url, { ctx, w: canvas.width, h: canvas.height, iw: img.naturalWidth, ih: img.naturalHeight });
      loaded();
    };
    img.src = url;
  }
  return pictures.get(url);
}

/* 0 = black, 1 = white */
function brightness(r, g, b) {
  const [R, G, B] = [r, g, b].map((v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

/* brightness of the part of a "cover" picture that sits under the point (x, y) of its box */
function sample(el, p, x, y) {
  const box = el.getBoundingClientRect();
  const scale = Math.max(box.width / p.iw, box.height / p.ih);
  const u = (x - box.left - (box.width - p.iw * scale) / 2) / (p.iw * scale);
  const v = (y - box.top - (box.height - p.ih * scale) / 2) / (p.ih * scale);
  try {
    const [r, g, b] = p.ctx.getImageData(Math.min(p.w - 1, Math.max(0, u * p.w)), Math.min(p.h - 1, Math.max(0, v * p.h)), 1, 1).data;
    return brightness(r, g, b);
  } catch { return 0.1; } // pictures from other sites (like YouTube thumbnails) cannot be read: count as dark
}

export function watchBrand(brand) {
  /* how bright the page is at one point, ignoring the name itself */
  function behind(x, y) {
    for (const el of document.elementsFromPoint(x, y)) {
      if (brand.contains(el)) continue;
      // pictures and videos on the page (not just CSS backgrounds): read the pixel under the point;
      // videos and embedded players cannot be read, so they count as dark
      if (el.tagName === 'VIDEO' || el.tagName === 'IFRAME') return 0.1;
      if (el.tagName === 'IMG') {
        const p = picture(el.currentSrc || el.src, update);
        return p ? sample(el, p, x, y) : 0.1;
      }
      const style = getComputedStyle(el);
      const url = style.backgroundImage.match(/^url\("(.*)"\)$/);
      if (url && !url[1].startsWith('data:')) { // (the grain on the page background is not a picture)
        const p = picture(url[1], update);
        return p ? sample(el, p, x, y) : 0;
      }
      const [r, g, b, a = 1] = (style.backgroundColor.match(/[\d.]+/g) || [0, 0, 0, 0]).map(Number);
      if (a > 0.5) return brightness(r, g, b);
    }
    return PAGE; // nothing painted there: the page itself
  }

  /* how much of the platinum fade is NOT yet covering the top image at this height (1 = none) */
  function shade(y) {
    const sheet = document.querySelector('.layout, .portfolio');
    if (!sheet) return 1;
    const fade = parseFloat(sheet.style.getPropertyValue('--fade')) || 0;
    const above = sheet.getBoundingClientRect().top - y; // distance from the point down to the sheet
    return above > 0 && above < fade ? above / fade : 1;
  }

  function update() {
    if (!brand.isConnected) return;
    const box = brand.getBoundingClientRect();
    const y = box.top + box.height / 2;
    const points = [0.1, 0.3, 0.5, 0.7, 0.9].map((f) => behind(box.left + box.width * f, y));
    const average = points.reduce((sum, v) => sum + v, 0) / points.length;
    const s = shade(y);
    const seen = average * s + PAGE * (1 - s); // the platinum fade lightens whatever it covers
    brand.classList.toggle('on-dark', seen <= 0.3);
  }

  const onScroll = () => requestAnimationFrame(update);
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', update);
  const timer = setInterval(update, 250);
  update();

  return () => {
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', update);
    clearInterval(timer);
  };
}
