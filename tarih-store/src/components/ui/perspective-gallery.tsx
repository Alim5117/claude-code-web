import { useEffect, useRef, useState, type ReactNode } from "react";
import "./perspective-gallery.css";

export type GalleryItem = {
  title: string;
  subtitle: string;
  /** Used for the generated gradient when there is no image. */
  hue?: number;
  image?: { src: string; srcSet?: string; alt: string };
};

const defaults: GalleryItem[] = [
  { title: "Dawn", subtitle: "Warm light, long shadows", hue: 40 },
  { title: "Tide", subtitle: "Slow blues and greens", hue: 200 },
  { title: "Ember", subtitle: "Low glow, high contrast", hue: 20 },
  { title: "Moss", subtitle: "Soft, quiet, organic", hue: 140 },
];

interface Props {
  title?: ReactNode;
  /** Plain-text title for aria-label; defaults to `title` when it is a string. */
  label?: string;
  description?: string;
  items?: GalleryItem[];
  className?: string;
  id?: string;
}

export function PerspectiveGallery({
  title = "Your work, front and centre.",
  label,
  description = "Move the pointer across the strip, ",
  items = defaults,
  className = "",
  id,
}: Props) {
  const [active, setActive] = useState(Math.floor(items.length / 2));
  const stage = useRef<HTMLDivElement>(null);
  const pos = useRef(active);
  const target = useRef(active);
  const cards = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    target.current = active;
  }, [active]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (stage.current) io.observe(stage.current);
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      pos.current += (target.current - pos.current) * (reduce ? 1 : 0.1);
      const w = Math.min(280, (stage.current?.clientWidth ?? 800) * 0.46);
      cards.current.forEach((el, i) => {
        if (!el) return;
        const d = i - pos.current;
        const a = Math.min(Math.abs(d), 3);
        el.style.transform = `translate3d(${d * w * 0.74}px,0,${-a * 110}px) rotateY(${Math.max(-1, Math.min(1, -d)) * Math.min(a, 1.4) * 38}deg) scale(${1 - a * 0.04})`;
        el.style.opacity = String(1 - Math.min(a / 3.4, 0.85));
        el.style.zIndex = String(100 - Math.round(a * 10));
      });
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [items.length]);

  const clamp = (n: number) => Math.max(0, Math.min(items.length - 1, n));
  const ariaLabel = label ?? (typeof title === "string" ? title : undefined);

  return (
    <section
      id={id}
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      className={`pgallery ${className}`.trim()}
    >
      <h2 className="pgallery__title">{title}</h2>
      <p className="pgallery__desc">{description}</p>

      <div
        ref={stage}
        className="pgallery__stage"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          setActive(clamp(Math.round(((e.clientX - r.left) / r.width) * (items.length - 1))));
        }}
      >
        {items.map((it, i) => {
          const hue = it.hue ?? 80;
          return (
            <div key={it.title} ref={(el) => { cards.current[i] = el; }} className="pgallery__slot">
              <button
                type="button"
                aria-label={`${it.title}, ${it.subtitle}`}
                aria-current={i === active}
                onClick={() => setActive(i)}
                className="pgallery__card"
                style={it.image ? undefined : {
                  background: `radial-gradient(120% 90% at 25% 15%, oklch(0.88 0.13 ${hue}), transparent 55%), radial-gradient(100% 80% at 85% 90%, oklch(0.55 0.17 ${hue + 40}), transparent 60%), oklch(0.28 0.05 ${hue + 20})`,
                }}
              >
                {it.image && (
                  <img
                    src={it.image.src}
                    srcSet={it.image.srcSet}
                    sizes="240px"
                    alt={it.image.alt}
                    loading="lazy"
                    draggable={false}
                  />
                )}
                <span className="pgallery__caption">
                  <span className="pgallery__name">{it.title}</span>
                  <span className="pgallery__sub">{it.subtitle}</span>
                </span>
              </button>
            </div>
          );
        })}
      </div>

    </section>
  );
}
