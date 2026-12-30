import type { AnsiSegment, AnsiStyle } from "../types/ansi";

const ESCAPE = /\x1b\[([0-9;]*)m/g;

// SGR 30-37 and 40-47, tuned for a dark background
const PALETTE = [
  "#000000",
  "#ef4444",
  "#22c55e",
  "#eab308",
  "#3b82f6",
  "#a855f7",
  "#06b6d4",
  "#e7e5e4",
];

const BRIGHT_PALETTE = [
  "#6b7280",
  "#f87171",
  "#4ade80",
  "#fde047",
  "#60a5fa",
  "#c084fc",
  "#22d3ee",
  "#ffffff",
];

function applyCodes(style: AnsiStyle, codes: string): AnsiStyle {
  const next = { ...style };
  for (const raw of codes.split(";")) {
    const code = raw === "" ? 0 : Number(raw);
    if (code === 0) return {};
    if (code === 1) next.bold = true;
    else if (code === 2) next.dim = true;
    else if (code === 22) {
      next.bold = false;
      next.dim = false;
    } else if (code >= 30 && code <= 37) next.fg = PALETTE[code - 30]!;
    else if (code === 39) next.fg = undefined;
    else if (code >= 40 && code <= 47) next.bg = PALETTE[code - 40]!;
    else if (code === 49) next.bg = undefined;
    else if (code >= 90 && code <= 97) next.fg = BRIGHT_PALETTE[code - 90]!;
    else if (code >= 100 && code <= 107) next.bg = BRIGHT_PALETTE[code - 100]!;
  }
  return next;
}

export function parseAnsi(input: string): AnsiSegment[] {
  const segments: AnsiSegment[] = [];
  let style: AnsiStyle = {};
  let last = 0;

  for (const match of input.matchAll(ESCAPE)) {
    const text = input.slice(last, match.index);
    if (text) segments.push({ text, style: { ...style } });
    last = match.index + match[0].length;
    style = applyCodes(style, match[1] ?? "");
  }

  const tail = input.slice(last);
  if (tail) segments.push({ text: tail, style: { ...style } });
  return segments;
}