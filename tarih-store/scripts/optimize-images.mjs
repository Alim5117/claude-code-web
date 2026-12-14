import sharp from "sharp";
import { mkdirSync } from "node:fs";
mkdirSync("public/images", { recursive: true });
for (const n of ["G_Front", "G_Back"]) {
  for (const w of [640, 1100]) {
    await sharp(`originals/${n}.jpg`).resize({ width: w }).webp({ quality: 82 }).toFile(`public/images/${n}-${w}.webp`);
  }
}
// Background pattern: only format change, no resampling.
await sharp("originals/G_Fon.jpg").extract({ left: 8, top: 8, width: 659, height: 1184 }).webp({ quality: 90 }).toFile("public/images/G_Fon.webp");
await sharp("originals/G_Front.jpg").resize({ width: 1200 }).jpeg({ quality: 84 }).toFile("public/images/og-image.jpg");
console.log("done");
