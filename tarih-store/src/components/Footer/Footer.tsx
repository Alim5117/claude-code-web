import { brandConfig } from "../../data/brandConfig";
import { ExternalLink } from "../ExternalLink";
import "./Footer.css";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__brand">{brandConfig.name}</p>
          <p className="footer__slogan">Культура в современном прочтении.</p>
        </div>
        <ul className="footer__links">
          <li><ExternalLink href={brandConfig.instagram}>Instagram</ExternalLink></li>
          <li><ExternalLink href={brandConfig.youtube}>YouTube</ExternalLink></li>
          <li><a href={`mailto:${brandConfig.email}`}>{brandConfig.email}</a></li>
        </ul>
        <p className="footer__copy caption">© 2026 TARIH STORE. All rights reserved.</p>
      </div>
    </footer>
  );
}
