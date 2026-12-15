import { PerspectiveGallery, type GalleryItem } from "../ui/perspective-gallery";

const items: GalleryItem[] = [
  {
    title: "Спереди",
    subtitle: "Лаконичная надпись, оливковый оттенок",
    image: {
      src: "./images/G_Front-640.webp",
      srcSet: "./images/G_Front-640.webp 640w, ./images/G_Front-1100.webp 1100w",
      alt: "Худи TARIH STORE, вид спереди",
    },
  },
  {
    title: "Сзади",
    subtitle: "Карта Башкортостана из культурных образов",
    image: {
      src: "./images/G_Back-640.webp",
      srcSet: "./images/G_Back-640.webp 640w, ./images/G_Back-1100.webp 1100w",
      alt: "Худи TARIH STORE, вид сзади: принт с картой Башкортостана",
    },
  },
  {
    title: "Узор",
    subtitle: "Каллиграфия, вдохновившая принты",
    image: { src: "./images/G_Fon.webp", alt: "Каллиграфический узор TARIH STORE" },
  },
];

export function Lookbook() {
  return (
    <PerspectiveGallery
      id="lookbook"
      label="Лукбук TARIH STORE"
      title="Детали, которые хочется рассмотреть."
      description="Проведите курсором по ленте."
      items={items}
    />
  );
}
