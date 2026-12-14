import { useState } from "react";
import type { ProductImage } from "../../data/products";
import "./ProductGallery.css";

/** Desktop: all views side by side. Mobile: one view + front/back switcher (CSS decides). */
export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="gallery">
      {images.length > 1 && (
        <div className="gallery__switch" role="group" aria-label="Вид изделия">
          {images.map((im, i) => (
            <button key={im.src} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
              {im.label ?? `Фото ${i + 1}`}
            </button>
          ))}
        </div>
      )}
      <div className="gallery__frames">
        {images.map((im, i) => (
          <figure key={im.src} className={`gallery__frame${i === active ? " is-active" : ""}`}>
            <img
              src={im.src}
              srcSet={im.srcSet}
              sizes="(max-width: 760px) 92vw, 34vw"
              alt={im.alt}
              width={1817}
              height={2272}
              loading="lazy"
            />
            {im.label && <figcaption className="caption">{im.label}</figcaption>}
          </figure>
        ))}
      </div>
    </div>
  );
}
