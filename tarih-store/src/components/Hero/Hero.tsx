import { brandConfig } from "../../data/brandConfig";
import { ExternalLink } from "../ExternalLink";
import { HornBorder, Medallion, Shanyrak } from "../Ornaments/Ornaments";
import "./Hero.css";

export function Hero() {
  return (
    <section className="hero has-ornament" id="top" aria-labelledby="hero-title">
      <Medallion className="ornament--bl hero__ornament" />
      <Shanyrak className="ornament--tr hero__ornament" />
      <div className="container hero__text">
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
      <HornBorder className="hero__border" />
    </section>
  );
}
