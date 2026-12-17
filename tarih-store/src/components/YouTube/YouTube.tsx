import { Medallion } from "../Ornaments/Ornaments";
import { YoutubeIcon } from "../BrandIcons";
import { brandConfig } from "../../data/brandConfig";
import { ExternalLink } from "../ExternalLink";
import "./YouTube.css";

export function YouTube() {
  return (
    <section className="section section--tint youtube has-ornament" id="youtube" aria-labelledby="youtube-title">
      <Medallion className="ornament--tr" />
      <div className="container youtube__inner">
        <div>
          <p className="eyebrow">05 — Видео</p>
          <h2 id="youtube-title" className="h2">BARSLO — YouTube</h2>
        </div>
        <div className="youtube__side">
          <p className="lead">Следи за нами и смотри больше контента на YouTube.</p>
          <ExternalLink className="btn btn--primary" href={brandConfig.youtube}>
            <YoutubeIcon /> Перейти на YouTube
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}
