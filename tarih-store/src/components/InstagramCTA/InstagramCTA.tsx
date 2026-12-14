import { InstagramIcon } from "../BrandIcons";
import { brandConfig } from "../../data/brandConfig";
import { ExternalLink } from "../ExternalLink";
import "./InstagramCTA.css";

export function InstagramCTA() {
  return (
    <section className="cta" id="instagram" aria-labelledby="cta-title">
      <div className="container cta__inner">
        <h2 id="cta-title" className="cta__title">Оставайся с&nbsp;нами.</h2>
        <div className="cta__side">
          <p className="lead">
            Новые дизайны, коллекции, процесс создания одежды и жизнь бренда — следи за нами в Instagram.
          </p>
          <ExternalLink className="btn btn--light" href={brandConfig.instagram}>
            <InstagramIcon /> Подписаться в Instagram
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}
