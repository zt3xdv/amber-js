export interface AnsiStyle {
  bold?: boolean;
  dim?: boolean;
  fg?: string;
  bg?: string;
}

export interface AnsiSegment {
  text: string;
  style: AnsiStyle;
}