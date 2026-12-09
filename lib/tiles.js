import { createTileSound } from './tileSound';

/* start screen: an invisible grid of tiles that glow under the cursor */
export function startTiles(intro) {
  const tileGrid = intro.querySelector('.tiles-bg');
  // gradient pairs: Klein blue → violet, green → site lime, aquamarine → sky blue,
  // fuchsia → purple, tangerine → amber
  const TILE_COLOURS = [['#4100f5', '#9b2dff'], ['#7cf01e', '#cfff04'], ['#9bf0e1', '#38c4ff'], ['#f037a5', '#a52bf0'], ['#ff4632', '#ffa414']];
  let tiles = [];
  let hovered = null;
  // the start-screen tiles have their own sound, played as recorded
  const sound = createTileSound({ file: '/sounds/start-tile.mp3', pitch: 1, volume: 0.09 });

  function buildTiles() {
    const { width, height } = tileGrid.getBoundingClientRect();
    const size = Math.max(64, Math.min(innerWidth * 0.08, 132));
    const cols = Math.max(1, Math.round(width / size)), rows = Math.max(1, Math.round(height / size));
    tileGrid.style.gridTemplate = `repeat(${rows}, 1fr) / repeat(${cols}, 1fr)`;
    tiles = Array.from({ length: cols * rows }, (_, i) => {
      const tile = document.createElement('i');
      // stepping by 1 across and 2 down means touching tiles never share a colour
      const [from, to = from] = TILE_COLOURS[(i % cols + 2 * Math.floor(i / cols)) % 5];
      tile.style.setProperty('--c', from);
      tile.style.setProperty('--c2', to);
      return tile;
    });
    tileGrid.replaceChildren(...tiles);
  }
  const resize = new ResizeObserver(buildTiles);
  resize.observe(tileGrid);

  function lightTiles(e) {
    let under = null;
    for (const tile of tiles) {
      const r = tile.getBoundingClientRect();
      const on = e.clientX >= r.left && e.clientX < r.right && e.clientY >= r.top && e.clientY < r.bottom;
      tile.classList.toggle('lit', on);
      if (on) under = tile;
    }
    if (under === hovered) return;
    hovered = under;
    if (under) sound.play();
    else sound.fadeOut();
  }
  intro.addEventListener('pointermove', lightTiles);
  intro.addEventListener('pointerdown', lightTiles);
  const dim = () => {
    tiles.forEach((tile) => tile.classList.remove('lit'));
    hovered = null;
    sound.fadeOut();
  };
  intro.addEventListener('pointerleave', dim);

  return () => {
    resize.disconnect();
    intro.removeEventListener('pointermove', lightTiles);
    intro.removeEventListener('pointerdown', lightTiles);
    intro.removeEventListener('pointerleave', dim);
    tileGrid.replaceChildren();
    sound.close();
  };
}
