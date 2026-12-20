import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const publicDir = path.join(root, "public");
const appDir = path.join(root, "app");
const brandDir = path.join(publicDir, "brand");

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#FAF9F6"/>
  <circle cx="1080" cy="80" r="260" fill="#EDE9FF"/>
  <circle cx="1080" cy="80" r="190" fill="none" stroke="#6D54C9" stroke-opacity=".18" stroke-width="1.5"/>
  <circle cx="90" cy="570" r="180" fill="#EAF0FF" opacity=".8"/>
  <g stroke="#4355BA" stroke-opacity=".18" stroke-width="1.2" fill="none">
    <path d="M760 300 C 860 300, 880 250, 1010 250"/>
    <path d="M760 332 C 870 332, 900 390, 1030 390"/>
    <path d="M760 364 C 850 364, 900 460, 1000 460"/>
  </g>
  <g fill="#ED795D">
    <circle cx="760" cy="300" r="6"/>
    <circle cx="1010" cy="250" r="6"/>
    <circle cx="1030" cy="390" r="6"/>
    <circle cx="1000" cy="460" r="6"/>
  </g>
  <g fill="#202747" font-family="DejaVu Sans, sans-serif">
    <text x="80" y="270" font-size="76" font-weight="700" letter-spacing="-3">Cloud systems,</text>
    <text x="80" y="355" font-size="76" font-weight="700" letter-spacing="-3">beautifully</text>
    <text x="80" y="440" font-size="76" font-weight="700" letter-spacing="-3">engineered.</text>
  </g>
  <g fill="#59607A" font-family="DejaVu Sans, sans-serif">
    <text x="80" y="510" font-size="24">Eman Ryan — Cloud &amp; DevSecOps Engineer</text>
  </g>
  <rect x="80" y="548" width="110" height="4" rx="2" fill="#4355BA"/>
  <circle cx="206" cy="550" r="6" fill="#ED795D"/>
  <text x="80" y="92" fill="#4355BA" font-family="DejaVu Sans, sans-serif" font-size="18" font-weight="700" letter-spacing="5">EMAN RYAN</text>
</svg>
`;

async function main() {
  await mkdir(brandDir, { recursive: true });

  const ogBase = await sharp(Buffer.from(ogSvg)).png().toBuffer();
  await sharp(ogBase).png().toFile(path.join(publicDir, "og.png"));

  const iconSource = path.join(publicDir, "brand", "favicon-64.png");
  // Trim the transparent padding before compositing so the monogram stays
  // legible at favicon sizes (16-48 px) while keeping a warm ivory tile.
  const iconMark = await sharp(iconSource).trim({ threshold: 10 }).png().toBuffer();
  const builtIcons = new Map<number, Buffer>();

  for (const [name, size] of [
    ["icon-192.png", 192],
    ["icon-512.png", 512],
  ] as const) {
    const markSize = Math.round(size * 0.78);
    const mark = await sharp(iconMark)
      .resize(markSize, markSize, { fit: "inside" })
      .png()
      .toBuffer();

    const tile = await sharp({
      create: {
        width: size,
        height: size,
        channels: 4,
        background: "#FAF9F6",
      },
    })
      .composite([{ input: mark, gravity: "center" }])
      .png()
      .toBuffer();

    builtIcons.set(size, tile);
    await writeFile(path.join(brandDir, name), tile);
  }

  const icon512 = builtIcons.get(512);
  if (!icon512) throw new Error("Missing 512px brand icon.");

  await sharp(icon512)
    .resize(180, 180)
    .png()
    .toFile(path.join(appDir, "apple-icon.png"));

  await sharp(icon512)
    .resize(180, 180)
    .png()
    .toFile(path.join(publicDir, "apple-touch-icon.png"));

  await sharp(icon512).resize(512, 512).png().toFile(path.join(appDir, "icon.png"));

  // Multi-size ICO (16/32/48) so crawlers and browsers find a real
  // /favicon.ico at the site root.
  const icoEntries = await Promise.all(
    [16, 32, 48].map(async (size) => ({
      size,
      data: await sharp(icon512).resize(size, size).png().toBuffer(),
    })),
  );
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(icoEntries.length, 4);

  let offset = 6 + icoEntries.length * 16;
  const directories: Buffer[] = [];
  const payloads: Buffer[] = [];
  for (const entry of icoEntries) {
    const directory = Buffer.alloc(16);
    directory.writeUInt8(entry.size, 0);
    directory.writeUInt8(entry.size, 1);
    directory.writeUInt8(0, 2);
    directory.writeUInt8(0, 3);
    directory.writeUInt16LE(1, 4);
    directory.writeUInt16LE(32, 6);
    directory.writeUInt32LE(entry.data.length, 8);
    directory.writeUInt32LE(offset, 12);
    offset += entry.data.length;
    directories.push(directory);
    payloads.push(entry.data);
  }
  await writeFile(
    path.join(publicDir, "favicon.ico"),
    Buffer.concat([header, ...directories, ...payloads]),
  );

  console.log(
    "Generated public/og.png, brand icons, favicon.ico, apple touch icon, and app icons.",
  );
}

main().catch((error) => {
  console.error("Asset generation failed.", error);
  process.exit(1);
});
