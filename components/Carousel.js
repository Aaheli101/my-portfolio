/* a looping banner like the strip on the About page: the images slide past on their own, endlessly.
   Hover pauses it and makes the image under the cursor a bit bigger. images: [{ src, alt }] */
export default function Carousel({ images, label }) {
  const set = (copy) => (
    <div className="loop-set" aria-hidden={copy ? true : undefined}>
      {images.map((img) => (
        <figure key={img.src} className="carousel-slide">
          <img src={img.src} alt={copy ? '' : img.alt} loading="eager" draggable="false" />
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
