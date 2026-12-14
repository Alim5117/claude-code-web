import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Header } from "../../src/components/Header/Header";

describe("Header", () => {
  it("shows logo and nav links with correct hrefs", () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: /tarih store/i })).toBeInTheDocument();
    const nav = screen.getByRole("navigation", { name: /основная/i });
    const hrefs = Array.from(nav.querySelectorAll("a")).map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual(["#products", "#about", "https://www.instagram.com/tarih.store/", "#contact"]);
  });
  it("opens and closes mobile menu", async () => {
    const user = userEvent.setup();
    render(<Header />);
    const btn = screen.getByRole("button", { name: /меню/i });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    await user.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{Escape}");
    expect(btn).toHaveAttribute("aria-expanded", "false");
  });
  it("closes the menu after choosing a section", async () => {
    const user = userEvent.setup();
    render(<Header />);
    const btn = screen.getByRole("button", { name: /меню/i });
    await user.click(btn);
    await user.click(screen.getByRole("link", { name: "О бренде" }));
    expect(btn).toHaveAttribute("aria-expanded", "false");
  });
});
