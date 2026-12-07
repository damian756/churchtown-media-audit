/**
 * The square mark: the node (straw) on the deep teal, for browser tabs, home screens and anything that asks the site
 * for a logo (7 Dec 2026). Writes public/icon.svg, public/logo.svg, public/icon.png (48), public/logo.png (512) and
 * app/favicon.ico (16, 32 and 48, each a PNG inside the .ico). The tab and home-screen icons Next serves are drawn
 * the same way in app/icon.tsx and app/apple-icon.tsx.
 *
 *   node scripts/draw-icons.mjs
 */
import { writeFileSync } from "node:fs";
import sharp from "sharp";

const DEEP = "#143F3B";
const STRAW = "#ECDCB0";
const mark = () =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${DEEP}"/><circle cx="32" cy="32" r="12.2" fill="${STRAW}"/></svg>\n`;

const png = (size) => sharp(Buffer.from(mark()), { density: 72 * (size / 64) * 4 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

function ico(images) {
  const head = Buffer.alloc(6 + 16 * images.length);
  head.writeUInt16LE(0, 0);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(images.length, 4);
  let offset = head.length;
  images.forEach(({ size, data }, i) => {
    const at = 6 + 16 * i;
    head.writeUInt8(size, at);
    head.writeUInt8(size, at + 1);
    head.writeUInt8(0, at + 2);
    head.writeUInt8(0, at + 3);
    head.writeUInt16LE(1, at + 4);
    head.writeUInt16LE(32, at + 6);
    head.writeUInt32LE(data.length, at + 8);
    head.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([head, ...images.map((i) => i.data)]);
}

writeFileSync("public/icon.svg", mark());
writeFileSync("public/logo.svg", mark());
writeFileSync("public/icon.png", await png(48));
writeFileSync("public/logo.png", await png(512));
writeFileSync("app/favicon.ico", ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(size) })))));
console.log("icon.svg, logo.svg, icon.png (48), logo.png (512), favicon.ico (16, 32, 48)");
