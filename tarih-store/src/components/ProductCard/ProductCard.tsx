import type { Product } from "../../data/products";
import { buildOrderMailto } from "../../utils/mailto";
import { brandConfig } from "../../data/brandConfig";
import { ExternalLink } from "../ExternalLink";
import { ProductGallery } from "../ProductGallery/ProductGallery";
import "./ProductCard.css";

const fmtPrice = (n: number) => `${new Intl.NumberFormat("ru-RU").format(n)} ₽`;

export function ProductCard({ product }: { product: Product }) {
  const { name, description, images, price, sizes, status } = product;
  const soon = status === "coming-soon";
  const hasPhotos = images.length > 0;
  return (
    <article className={`card card--${product.category}`}>
      <div className="card__media">
        {hasPhotos ? (
          <ProductGallery images={images} />
        ) : (
          <div className="card__placeholder">
            <span className="card__placeholder-word" aria-hidden>{name}</span>
            <p className="card__placeholder-text">
              Футболки уже есть — фотографии и свежие модели смотрите в&nbsp;нашем Instagram.
            </p>
            <ExternalLink className="card__placeholder-link" href={brandConfig.instagram}>
              Смотреть в Instagram →
            </ExternalLink>
          </div>
        )}
      </div>
      <div className="card__body">
        {soon && hasPhotos && <p className="badge">Скоро</p>}
        <h3 className="h3">{name}</h3>
        <p className="card__desc">{description}</p>
        <dl className="card__meta">
          {price !== undefined && (<><dt>Цена</dt><dd>{fmtPrice(price)}</dd></>)}
          {sizes && sizes.length > 0 && (<><dt>Размеры</dt><dd>{sizes.join(", ")}</dd></>)}
        </dl>
        {price === undefined && !soon && <p className="caption card__note">Стоимость и наличие уточняйте при заказе</p>}
        {soon ? (
          <p className="card__soon">Скоро в коллекции</p>
        ) : (
          <a className="btn btn--primary" href={buildOrderMailto(name)}>Заказать</a>
        )}
      </div>
    </article>
  );
}
