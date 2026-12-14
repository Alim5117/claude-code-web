import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Products } from "../../src/components/Products/Products";
import { ProductCard } from "../../src/components/ProductCard/ProductCard";
import { products } from "../../src/data/products";
import type { Product } from "../../src/data/products";

describe("Products", () => {
  it("renders a card for every visible product from data", () => {
    render(<Products />);
    const visible = products.filter((p) => p.status !== "hidden");
    for (const p of visible) expect(screen.getByRole("heading", { name: p.name })).toBeInTheDocument();
  });
  it("hoodie has front and back photos", () => {
    const hoodie = products.find((p) => p.category === "hoodie")!;
    expect(hoodie.images.map((i) => i.label)).toEqual(["Спереди", "Сзади"]);
    render(<ProductCard product={hoodie} />);
    expect(screen.getAllByRole("img").length).toBe(2);
  });
  it("order link uses brand email and product name in subject", () => {
    const hoodie = products.find((p) => p.category === "hoodie")!;
    render(<ProductCard product={hoodie} />);
    const a = screen.getByRole("link", { name: /заказать/i });
    const href = a.getAttribute("href")!;
    expect(href).toMatch(/^mailto:musin\.rasull@mail\.ru\?/);
    expect(new URLSearchParams(href.split("?")[1]).get("subject")).toContain(hoodie.name.toLowerCase());
  });
  it("does not show a price when absent, shows note instead", () => {
    const p: Product = { id: "x", name: "X", category: "hoodie", description: "d", images: [], status: "available" };
    render(<ProductCard product={p} />);
    expect(screen.queryByText(/₽|руб|\b0\b/)).toBeNull();
    expect(screen.getByText(/стоимость и наличие уточняйте при заказе/i)).toBeInTheDocument();
  });
  it("shows price when provided", () => {
    const p: Product = { id: "x", name: "X", category: "hoodie", description: "d", images: [], status: "available", price: 5990 };
    render(<ProductCard product={p} />);
    expect(screen.getByText(/5\s?990/)).toBeInTheDocument();
  });
  it("hoodie and t-shirt have the agreed prices and sizes", () => {
    const hoodie = products.find((p) => p.category === "hoodie")!;
    const tshirt = products.find((p) => p.category === "tshirt")!;
    expect(hoodie.price).toBe(4590);
    expect(tshirt.price).toBe(2490);
    expect(hoodie.sizes).toEqual(["S", "M", "L"]);
    expect(tshirt.sizes).toEqual(["S", "M", "L"]);
  });
  it("t-shirt has no fake photo, points to Instagram and can be ordered", () => {
    const t = products.find((p) => p.category === "tshirt")!;
    render(<ProductCard product={t} />);
    expect(screen.queryByRole("img")).toBeNull();
    const ig = screen.getByRole("link", { name: /instagram/i });
    expect(ig).toHaveAttribute("href", "https://www.instagram.com/tarih.store/");
    expect(ig).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByText(/2\s?490/)).toBeInTheDocument();
    expect(screen.getByText("S, M, L")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /заказать/i }).getAttribute("href")).toMatch(/^mailto:/);
  });
  it("mobile switcher toggles front/back", async () => {
    const hoodie = products.find((p) => p.category === "hoodie")!;
    const user = userEvent.setup();
    render(<ProductCard product={hoodie} />);
    const group = screen.getByRole("group", { name: /вид изделия/i });
    const back = within(group).getByRole("button", { name: "Сзади" });
    expect(within(group).getByRole("button", { name: "Спереди" })).toHaveAttribute("aria-pressed", "true");
    await user.click(back);
    expect(back).toHaveAttribute("aria-pressed", "true");
  });
});
