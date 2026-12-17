import { HornBorder, Shanyrak } from "../Ornaments/Ornaments";
import { products } from "../../data/products";
import { ProductCard } from "../ProductCard/ProductCard";
import "./Products.css";

export function Products() {
  const visible = products.filter((p) => p.status !== "hidden");
  return (
    <section className="section products has-ornament" id="products" aria-labelledby="products-title">
      <Shanyrak className="ornament--tr" />
      <div className="container">
        <HornBorder className="products__border" />
        <header className="products__head">
          <p className="eyebrow">02 — Коллекция</p>
          <h2 id="products-title" className="h2">Коллекция TARIH STORE</h2>
          <p className="lead">
            Одежда, в которой сочетаются современный стиль, комфорт и культурная идентичность.
          </p>
        </header>
        <div className="products__list">
          {visible.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
}
