import { buildOrderMailto } from "../../src/utils/mailto";
import { brandConfig } from "../../src/data/brandConfig";

describe("buildOrderMailto", () => {
  it("addresses the brand email and puts product name in the subject", () => {
    const href = buildOrderMailto("Худи");
    expect(href.startsWith(`mailto:${brandConfig.email}?`)).toBe(true);
    const q = new URLSearchParams(href.split("?")[1]);
    expect(q.get("subject")).toBe("Заказ худи — TARIH STORE");
    expect(q.get("body")).toContain("Худи");
  });
  it("percent-encodes (no raw spaces or cyrillic)", () => {
    expect(buildOrderMailto("Футболка")).toMatch(/^mailto:[^\s]+$/);
    expect(buildOrderMailto("Футболка")).not.toMatch(/[а-яА-Я]/);
  });
});
