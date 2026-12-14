import { useReveal } from "../../hooks/useReveal";
import "./Philosophy.css";

export function Philosophy() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="section philosophy" id="philosophy" aria-labelledby="philosophy-title">
      <div className="container reveal" ref={ref}>
        <p className="eyebrow">03 — Философия</p>
        <h2 id="philosophy-title" className="philosophy__title">
          <span>Традиции.</span> <span>Эстетика.</span> <span>Современность.</span>
        </h2>
        <div className="philosophy__copy">
          <p className="lead">В основе наших дизайнов лежит культурное наследие башкирского народа.</p>
          <p>
            Мы переосмысливаем знакомые мотивы, адаптируя их к современному стилю. Нам важно сохранить характер и
            идентичность, создавая одежду, которую хочется носить каждый день.
          </p>
        </div>
      </div>
    </section>
  );
}
