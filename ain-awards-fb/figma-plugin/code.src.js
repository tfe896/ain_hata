// AIN Awards 2026 — FB-віжуал 1080×1080 «Хто рухає український DefTech уперед?»
// Фон (люди, логотипи партнерів, плашка, лого AIN, світловий промінь) — картинка з макета дизайнерки без старого заголовка.
// Заголовок — окремий редагований текстовий шар.

// Шрифт заголовка: якщо у файлі дизайнерки інший — впишіть його першим у список.
const FONTS = [
  { family: "Inter", style: "Regular" },
];
const TEXT = "Хто рухає\nукраїнський DefTech\nуперед?";
const ACCENT = "український DefTech";
const WHITE = { r: 244 / 255, g: 244 / 255, b: 237 / 255 };
const LAVENDER = { r: 181 / 255, g: 200 / 255, b: 252 / 255 };
const SIZE = 65;          // кегль (у макеті 1080)
const LINE = 71.5;        // міжрядковий, px
const FIRST_BASELINE = 268; // базова лінія першого рядка, як в оригіналі

const BG_B64 = "__BG__";

function b64ToBytes(b64) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  const lookup = new Uint8Array(256);
  for (let i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;
  let len = b64.length * 0.75;
  if (b64[b64.length - 1] === "=") len--;
  if (b64[b64.length - 2] === "=") len--;
  const bytes = new Uint8Array(len);
  let p = 0;
  for (let i = 0; i < b64.length; i += 4) {
    const a = lookup[b64.charCodeAt(i)], b = lookup[b64.charCodeAt(i + 1)];
    const c = lookup[b64.charCodeAt(i + 2)], d = lookup[b64.charCodeAt(i + 3)];
    bytes[p++] = (a << 2) | (b >> 4);
    if (p < len) bytes[p++] = ((b & 15) << 4) | (c >> 2);
    if (p < len) bytes[p++] = ((c & 3) << 6) | d;
  }
  return bytes;
}

async function pickFont() {
  for (const f of FONTS) {
    try { await figma.loadFontAsync(f); return f; } catch (e) { /* далі */ }
  }
  const f = { family: "Inter", style: "Regular" };
  await figma.loadFontAsync(f);
  return f;
}

(async () => {
  const font = await pickFont();

  const frame = figma.createFrame();
  frame.name = "AIN Awards 1080x1080 — DefTech";
  frame.resize(1080, 1080);
  frame.clipsContent = true;
  const img = figma.createImage(b64ToBytes(BG_B64));
  frame.fills = [{ type: "SOLID", color: { r: 0.04, g: 0.05, b: 0.12 } }];

  const bg = figma.createRectangle();
  bg.name = "bg — люди, партнери, лого (картинка)";
  bg.resize(1080, 1080);
  bg.fills = [{ type: "IMAGE", imageHash: img.hash, scaleMode: "FILL" }];
  bg.locked = true;
  frame.appendChild(bg);

  const t = figma.createText();
  t.name = "Заголовок";
  t.fontName = font;
  t.characters = TEXT;
  t.fontSize = SIZE;
  t.lineHeight = { value: LINE, unit: "PIXELS" };
  t.letterSpacing = { value: 0, unit: "PIXELS" };
  t.textAlignHorizontal = "CENTER";
  t.textAutoResize = "HEIGHT";
  t.resize(1000, t.height);
  t.fills = [{ type: "SOLID", color: WHITE }];
  const i = TEXT.indexOf(ACCENT);
  if (i >= 0) t.setRangeFills(i, i + ACCENT.length, [{ type: "SOLID", color: LAVENDER }]);
  frame.appendChild(t);
  // Ставимо першу базову лінію на місце оригіналу (Inter: ascender .969, descender .242 em).
  const asc = 0.96875 * SIZE, desc = 0.2421875 * SIZE;
  const baselineInBox = (LINE - (asc + desc)) / 2 + asc;
  t.x = 40;
  t.y = Math.round(FIRST_BASELINE - baselineInBox);

  const c = figma.viewport.center;
  frame.x = Math.round(c.x - 540);
  frame.y = Math.round(c.y - 540);
  figma.currentPage.selection = [frame];
  figma.viewport.scrollAndZoomIntoView([frame]);
  figma.closePlugin("Готово: AIN Awards 1080×1080, шрифт " + font.family + " " + font.style);
})().catch((e) => figma.closePlugin("Помилка: " + (e && e.message ? e.message : e)));
