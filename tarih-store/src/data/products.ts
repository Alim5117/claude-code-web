export type ProductCategory = "hoodie" | "tshirt";
export type ProductStatus = "available" | "coming-soon" | "hidden";

export interface ProductImage { src: string; srcSet?: string; alt: string; label?: string }

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  images: ProductImage[];
  price?: number;
  sizes?: string[];
  status: ProductStatus;
}

const img = (name: string) => ({
  src: `./images/${name}-1100.webp`,
  srcSet: `./images/${name}-640.webp 640w, ./images/${name}-1100.webp 1100w`,
});

export const products: Product[] = [
  {
    id: "hoodie-bashkortostan",
    name: "Худи",
    category: "hoodie",
    description:
      "Свободный крой, плотная ткань оливкового оттенка. Спереди — лаконичная надпись, на спине — карта Башкортостана, собранная из культурных образов.",
    images: [
      { ...img("G_Front"), alt: "Худи TARIH STORE, вид спереди", label: "Спереди" },
      { ...img("G_Back"), alt: "Худи TARIH STORE, вид сзади: принт с картой Башкортостана", label: "Сзади" },
    ],
    price: 4590,
    sizes: ["S", "M", "L"],
    status: "available",
  },
  {
    id: "tshirt",
    name: "Футболка",
    category: "tshirt",
    description: "Лёгкая повседневная футболка с тем же культурным кодом в современном прочтении.",
    images: [],
    price: 2490,
    sizes: ["S", "M", "L"],
    status: "available",
  },
];
