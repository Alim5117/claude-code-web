import { Medallion } from "../Ornaments/Ornaments";
import { useReveal } from "../../hooks/useReveal";
import "./About.css";

export function About() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="section section--tint about has-ornament" id="about" aria-labelledby="about-title">
      <Medallion className="ornament--br" />
      <div className="container about__grid reveal" ref={ref}>
        <p className="eyebrow about__index">01 — О бренде</p>
        <h2 id="about-title" className="h2">Больше, чем просто одежда.</h2>
        <div className="about__copy">
          <p className="lead">
            TARIH STORE — это переосмысление культурного наследия башкирского народа через современную одежду.
          </p>
          <p>
            Мы объединяем культурные мотивы и минималистичный дизайн, создавая вещи, которые органично вписываются в
            повседневную жизнь.
          </p>
        </div>
      </div>
    </section>
  );
}
