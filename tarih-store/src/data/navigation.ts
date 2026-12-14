import { brandConfig } from "./brandConfig";

export interface NavItem { label: string; href: string; external?: boolean }

export const navigation: NavItem[] = [
  { label: "Коллекция", href: "#products" },
  { label: "О бренде", href: "#about" },
  { label: "Instagram", href: brandConfig.instagram, external: true },
  { label: "Контакты", href: "#contact" },
];
