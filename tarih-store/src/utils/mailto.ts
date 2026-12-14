import { brandConfig } from "../data/brandConfig";

export function buildOrderMailto(productName: string): string {
  const subject = `Заказ ${productName.toLowerCase()} — ${brandConfig.name}`;
  const body = `Здравствуйте!\n\nХочу заказать: ${productName}.\nРазмер: \nГород доставки: \n`;
  const q = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return `mailto:${brandConfig.email}?${q}`;
}
