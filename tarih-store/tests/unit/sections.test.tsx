import { render, screen } from "@testing-library/react";
import { About } from "../../src/components/About/About";
import { Philosophy } from "../../src/components/Philosophy/Philosophy";
import { Production } from "../../src/components/Production/Production";
import { InstagramCTA } from "../../src/components/InstagramCTA/InstagramCTA";
import { YouTube } from "../../src/components/YouTube/YouTube";
import { Contact } from "../../src/components/Contact/Contact";
import { Footer } from "../../src/components/Footer/Footer";
import { App } from "../../src/App";

const external = (el: HTMLElement) => {
  expect(el).toHaveAttribute("target", "_blank");
  expect(el).toHaveAttribute("rel", "noopener noreferrer");
};

describe("content sections", () => {
  it("About / Philosophy / Production headings", () => {
    render(<><About /><Philosophy /><Production /></>);
    expect(screen.getByRole("heading", { name: /больше, чем просто одежда/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /традиции\. эстетика\. современность/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /создаём сами\. продумываем детали/i })).toBeInTheDocument();
  });
  it("Instagram CTA", () => {
    render(<InstagramCTA />);
    expect(screen.getByRole("heading", { name: /оставайся\s+с\s+нами/i })).toBeInTheDocument();
    const a = screen.getByRole("link", { name: /подписаться в instagram/i });
    expect(a).toHaveAttribute("href", "https://www.instagram.com/tarih.store/");
    external(a);
  });
  it("YouTube", () => {
    render(<YouTube />);
    const a = screen.getByRole("link", { name: /перейти на youtube/i });
    expect(a).toHaveAttribute("href", "https://www.youtube.com/@barslo3729");
    external(a);
  });
  it("Contact shows email and mailto", () => {
    render(<Contact />);
    expect(screen.getByText("musin.rasull@mail.ru")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /написать нам/i })).toHaveAttribute("href", "mailto:musin.rasull@mail.ru");
  });
  it("Footer", () => {
    render(<Footer />);
    expect(screen.getByText("© 2026 TARIH STORE. All rights reserved.")).toBeInTheDocument();
    external(screen.getByRole("link", { name: /youtube/i }));
  });
  it("App has one h1, all anchors exist, no href='#'", () => {
    const { container } = render(<App />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    for (const id of ["products", "about", "contact"]) expect(container.querySelector(`#${id}`)).not.toBeNull();
    expect(container.querySelector('a[href="#"]')).toBeNull();
  });
});
