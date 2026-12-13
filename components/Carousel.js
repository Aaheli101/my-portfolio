/* a looping banner like the strip on the About page: the images slide past on their own, endlessly.
   Hover pauses it, makes the image under the cursor a bit bigger and shows a red strip with the name.
   images: [{ src, alt, name, role }] (name and role are optional) */
export default function Carousel({ images, label }) {
  const set = (copy) => (
    <div className="loop-set" aria-hidden={copy ? true : undefined}>
      {images.map((img) => (
        <figure key={img.src} className="carousel-slide">
          <img src={img.src} alt={copy ? '' : img.alt} loading="eager" draggable="false" />
          {img.name && (
            <figcaption className="carousel-name" aria-hidden={copy ? true : undefined}>
              <b>{img.name}</b>{img.role && <i>( {img.role} )</i>}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
  return (
    <div className="carousel" role="region" aria-label={label}>
      <div className="loop-track">{set(false)}{set(true)}</div>
    </div>
  );
}
