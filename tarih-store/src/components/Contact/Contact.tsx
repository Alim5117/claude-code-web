import { Shanyrak } from "../Ornaments/Ornaments";
import { Mail } from "lucide-react";
import { brandConfig } from "../../data/brandConfig";
import "./Contact.css";

export function Contact() {
  return (
    <section className="section contact has-ornament" id="contact" aria-labelledby="contact-title">
      <Shanyrak className="ornament--br" />
      <div className="container contact__inner">
        <p className="eyebrow">06 — Контакты</p>
        <h2 id="contact-title" className="h2">Есть вопросы или хочешь заказать?</h2>
        <p className="lead">
          Напиши нам, и мы поможем с оформлением заказа или ответим на интересующие вопросы.
        </p>
        <p className="contact__email">
          <span className="caption">Email</span>
          <span className="contact__address">{brandConfig.email}</span>
        </p>
        <a className="btn btn--primary" href={`mailto:${brandConfig.email}`}>
          <Mail size={18} aria-hidden /> Написать нам
        </a>
      </div>
    </section>
  );
}
