/**
 * Rozměry obrázku z hlavičky souboru (WebP, PNG, JPEG), bez závislostí.
 * Používá se při buildu, aby se screenshoty vykreslily ve skutečném poměru stran
 * (width/height na <img>, žádný ořez přes object-fit).
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type Size = { width: number; height: number };

const cache = new Map<string, Size | null>();

/** `src` je cesta z public/, např. „/ukazky/podpis-4-podpis.webp“. */
export function publicImageSize(src: string): Size | null {
  if (cache.has(src)) return cache.get(src)!;
  const file = join(process.cwd(), "public", src.replace(/^\//, ""));
  const size = existsSync(file) ? readSize(readFileSync(file)) : null;
  cache.set(src, size);
  return size;
}

export function publicFileExists(src: string): boolean {
  return src.startsWith("/") && !src.includes("..") && existsSync(join(process.cwd(), "public", src.slice(1)));
}

function readSize(b: Buffer): Size | null {
  // PNG
  if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }
  // WebP
  if (b.length > 30 && b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const chunk = b.toString("ascii", 12, 16);
    if (chunk === "VP8X") return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
    if (chunk === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    if (chunk === "VP8L") {
      const bits = b.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    return null;
  }
  // JPEG: hledá rámec SOFn
  if (b.length > 4 && b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) return null;
      const marker = b[i + 1];
      const len = b.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
      }
      i += 2 + len;
    }
  }
  return null;
}
