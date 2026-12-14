import { render, screen } from "@testing-library/react";
import { Hero } from "../../src/components/Hero/Hero";

describe("Hero", () => {
  it("renders heading, subtitle, image and CTAs", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1, name: /культура\s+в\s+современном\s+прочтении/i })).toBeInTheDocument();
    expect(screen.getByText(/худи и футболки, вдохновлённые/i)).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAttribute("src");
    expect(screen.getByRole("link", { name: "Посмотреть коллекцию" })).toHaveAttribute("href", "#products");
    const ig = screen.getByRole("link", { name: /наш instagram/i });
    expect(ig).toHaveAttribute("href", "https://www.instagram.com/tarih.store/");
    expect(ig).toHaveAttribute("rel", "noopener noreferrer");
  });
});
