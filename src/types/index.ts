export type ElementType = "text" | "rectangle";

export interface BaseElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
}

export interface TextElement extends BaseElement {
  type: "text";
  text: string;
  fontSize: number;
  color: string;
  fontWeight?: string;
  fontFamily?: string;
}

export interface RectangleElement extends BaseElement {
  type: "rectangle";
  fillColor: string;
}

export type CanvasElement = TextElement | RectangleElement;

// Command Pattern for Undo/Redo
export interface Command {
  execute: () => void;
  undo: () => void;
}
