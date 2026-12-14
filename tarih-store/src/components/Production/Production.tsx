import { useReveal } from "../../hooks/useReveal";
import "./Production.css";

export function Production() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="section production" id="production" aria-labelledby="production-title">
      <div className="container production__grid reveal" ref={ref}>
        <figure className="production__figure">
          <img
            src="./images/G_Back-1100.webp"
            srcSet="./images/G_Back-640.webp 640w, ./images/G_Back-1100.webp 1100w"
            sizes="(max-width: 900px) 92vw, 40vw"
            width={1817}
            height={2272}
            loading="lazy"
            alt="Худи TARIH STORE, вид сзади: линейный принт с картой Башкортостана"
          />
        </figure>
        <div className="production__text">
          <p className="eyebrow">04 — Производство</p>
          <h2 id="production-title" className="h2">Создаём сами. Продумываем детали.</h2>
          <p className="lead">
            Мы самостоятельно занимаемся пошивом одежды, уделяя внимание удобству, посадке и повседневной практичности
            изделий.
          </p>
          <p>
            Наша задача — создавать вещи, которые отражают индивидуальность и остаются комфортными в повседневной жизни.
          </p>
        </div>
      </div>
    </section>
  );
}
