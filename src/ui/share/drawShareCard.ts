/**
 * Draws one share card on a canvas, in the visitor's own browser. Nothing is
 * sent anywhere to make it.
 *
 * Text is measured first and the portrait takes the room that is left, so a
 * long name never runs into anything. The portrait is always shown whole, like
 * a framed picture: a crop that suits one face cuts through another.
 */
import type { ShareCardContent } from "@core/sharing/shareCard";

export type ShareCardFormat = "post" | "story";
export type ShareCardTone = "light" | "violet";

export const SHARE_CARD_SIZE: Record<ShareCardFormat, { width: number; height: number }> = {
  post: { width: 1080, height: 1350 },
  story: { width: 1080, height: 1920 },
};

/** Canvas cannot read CSS variables per theme, and a card must look the same in light and dark mode. Values are the light theme's own. */
const COLOURS: Record<ShareCardTone, { paper: string; ink: string; quiet: string; accent: string; edge: string }> = {
  light: { paper: "#faf8f4", ink: "#1c1a17", quiet: "#55504a", accent: "#4a3f6b", edge: "#cdc5b8" },
  violet: { paper: "#4a3f6b", ink: "#faf8f4", quiet: "#ddd8e8", accent: "#f0e2cd", edge: "#8d82ad" },
};

const MARGIN = 88;
/** Apps cover the top and bottom of a 9:16 story with their own controls. */
const INSET: Record<ShareCardFormat, { top: number; bottom: number }> = {
  post: { top: 88, bottom: 90 },
  story: { top: 260, bottom: 330 },
};

export interface ShareCardFonts {
  display: string;
  sans: string;
}

type Ctx = CanvasRenderingContext2D;

/** Breaks at spaces; a single word wider than the line is broken by letter. */
export function wrapText(measure: (s: string) => number, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const next = line ? `${line} ${word}` : word;
    if (measure(next) <= maxWidth) {
      line = next;
      continue;
    }
    if (line) lines.push(line);
    line = "";
    for (const ch of word) {
      if (line && measure(line + ch) > maxWidth) {
        lines.push(line);
        line = "";
      }
      line += ch;
    }
  }
  if (line) lines.push(line);
  return lines;
}

interface Block {
  height: number;
  draw: (top: number) => void;
}

function textBlock(
  ctx: Ctx,
  text: string,
  o: { family: string; weight: number; size: number; minSize: number; maxLines: number; leading: number; colour: string; width: number },
): Block {
  let { size } = o;
  const setFont = () => (ctx.font = `${o.weight} ${size}px ${o.family}`);
  const wrap = () => {
    setFont();
    return wrapText((s) => ctx.measureText(s).width, text, o.width);
  };
  let lines = wrap();
  while (lines.length > o.maxLines && size > o.minSize) {
    size -= 2;
    lines = wrap();
  }
  const step = size * o.leading;
  return {
    height: lines.length * step,
    draw(top) {
      setFont();
      ctx.fillStyle = o.colour;
      ctx.textBaseline = "alphabetic";
      lines.forEach((l, i) => ctx.fillText(l, MARGIN, top + i * step + step / 2 + size * 0.35));
    },
  };
}

export function drawShareCard(
  ctx: Ctx,
  content: ShareCardContent,
  o: {
    format: ShareCardFormat;
    tone: ShareCardTone;
    showMatch: boolean;
    fonts: ShareCardFonts;
    /** Printed on every card. */
    siteHost: string;
    portrait?: CanvasImageSource & { naturalWidth: number; naturalHeight: number };
  },
): void {
  const { width, height } = SHARE_CARD_SIZE[o.format];
  const c = COLOURS[o.tone];
  const inset = INSET[o.format];
  const column = width - MARGIN * 2;
  const words = !o.portrait;
  const { display, sans } = o.fonts;
  const base = { width: column, colour: c.ink };

  ctx.fillStyle = c.paper;
  ctx.fillRect(0, 0, width, height);

  // Foot: always at the bottom, so every card ends the same way.
  const footBase = height - inset.bottom;
  ctx.fillStyle = c.edge;
  ctx.fillRect(MARGIN, footBase - 92, column, 2);
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = c.ink;
  ctx.font = `600 34px ${sans}`;
  ctx.fillText("The Great Inside", MARGIN, footBase - 30);
  ctx.fillStyle = c.quiet;
  ctx.font = `400 28px ${sans}`;
  ctx.fillText(o.siteHost, MARGIN, footBase + 10);
  if (o.showMatch) {
    ctx.textAlign = "right";
    ctx.fillStyle = c.accent;
    ctx.font = `600 40px ${sans}`;
    ctx.fillText(content.match, width - MARGIN, footBase - 14);
    ctx.textAlign = "left";
  }

  const heading = textBlock(ctx, content.heading, {
    ...base, family: sans, weight: 600, size: 36, minSize: 26, maxLines: 2, leading: 1.35, colour: c.accent,
  });
  const name = textBlock(ctx, content.name, {
    ...base, family: display, weight: 400, size: words ? 68 : 84, minSize: 48, maxLines: 2, leading: 1.16,
  });
  const meta = textBlock(ctx, content.meta, {
    ...base, family: sans, weight: 400, size: 32, minSize: 24, maxLines: 2, leading: 1.4, colour: c.quiet,
  });
  const line = textBlock(ctx, content.line, {
    ...base,
    family: display,
    weight: 400,
    size: words ? (o.format === "story" ? 104 : 92) : 46,
    minSize: words ? 60 : 36,
    maxLines: words ? 6 : 4,
    leading: words ? 1.2 : 1.36,
  });

  const top = inset.top;
  const bottom = footBase - 92;
  heading.draw(top);

  if (words) {
    // The sentence is the picture here; the name signs it, like a wall label.
    const signed = name.height + 10 + meta.height;
    line.draw(top + heading.height + 56);
    const signTop = bottom - 56 - signed;
    ctx.fillStyle = c.accent;
    ctx.fillRect(MARGIN, signTop - 40, 72, 6);
    name.draw(signTop);
    meta.draw(signTop + name.height + 10);
    return;
  }

  const image = o.portrait!;
  const below = 44 + name.height + 8 + meta.height + 36 + line.height + 44;
  const room = bottom - (top + heading.height + 32) - below - 34;
  const scale = Math.min(column / image.naturalWidth, room / image.naturalHeight);
  const w = image.naturalWidth * scale;
  const h = image.naturalHeight * scale;
  let y = top + heading.height + 32;
  ctx.drawImage(image, MARGIN, y, w, h);
  ctx.strokeStyle = c.edge;
  ctx.lineWidth = 2;
  ctx.strokeRect(MARGIN, y, w, h);
  y += h;
  if (content.portrait) {
    ctx.fillStyle = c.quiet;
    ctx.font = `400 20px ${sans}`;
    ctx.fillText(content.portrait.credit, MARGIN, y + 30);
  }
  y += 34 + 44;
  name.draw(y);
  y += name.height + 8;
  meta.draw(y);
  y += meta.height + 36;
  line.draw(y);
}
