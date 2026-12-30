import type { CSSProperties } from "react";
import { parseAnsi } from "../../utils/ansi";
import type { AnsiStyle } from "../../types/ansi";

function styleOf(style: AnsiStyle): CSSProperties {
  return {
    background: style.bg,
    color: style.fg,
    fontWeight: style.bold ? 700 : undefined,
    opacity: style.dim ? 0.6 : undefined,
  };
}

export function AnsiText({ text }: { text: string }) {
  return (
    <>
      {parseAnsi(text).map((segment, index) => (
        <span key={index} style={styleOf(segment.style)}>
          {segment.text}
        </span>
      ))}
    </>
  );
}