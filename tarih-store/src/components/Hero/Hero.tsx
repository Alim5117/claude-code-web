import { brandConfig } from "../../data/brandConfig";
import { ExternalLink } from "../ExternalLink";
import "./Hero.css";

export function Hero() {
  return (
    <section className="hero has-pattern" id="top" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__text">
          <p className="eyebrow">{brandConfig.name}</p>
          <h1 id="hero-title" className="display">
            Культура в&nbsp;современном прочтении.
          </h1>
          <p className="lead">
            Худи и футболки, вдохновлённые культурой башкирского народа. Современная эстетика, минимализм и комфорт в
            повседневной жизни.
          </p>
          <div className="hero__cta">
            <a className="btn btn--primary" href="#products">Посмотреть коллекцию</a>
            <ExternalLink className="btn btn--ghost" href={brandConfig.instagram}>Наш Instagram</ExternalLink>
          </div>
        </div>
        <figure className="hero__figure">
          <img
            src="./images/G_Front-1100.webp"
            srcSet="./images/G_Front-640.webp 640w, ./images/G_Front-1100.webp 1100w"
            sizes="(max-width: 900px) 90vw, 46vw"
            width={1817}
            height={2272}
            alt="Худи TARIH STORE оливкового цвета, вид спереди"
            fetchPriority="high"
          />
          <figcaption className="caption hero__caption">Худи · вид спереди</figcaption>
        </figure>
      </div>
    </section>
  );
}
