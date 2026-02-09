import { v4 as uuid } from "uuid";
import type { CanvasElement, TextElement, RectangleElement } from "../types";

/**
 * Export to Smartly-like Ad Template format
 * Standard 1080x1080 (Instagram square), with variable binding {{}}
 */
export const exportAdTemplate = (elements: CanvasElement[]) => {
  // Extract variables from text elements (e.g., {{product.name}})
  const extractVariables = (text: string): string[] => {
    const matches = text.match(/\{\{(.+?)\}\}/g);
    return matches ? matches.map((m) => m.slice(2, -2).trim()) : [];
  };

  const variables = new Set<string>();

  const exportedElements = elements.map((el) => {
    const base = {
      id: el.id,
      type: el.type,
      bounds: {
        x: Math.round(el.x),
        y: Math.round(el.y),
        width: Math.round(el.width),
        height: Math.round(el.height),
      },
      rotation: el.rotation,
    };

    if (el.type === "text") {
      const textEl = el as TextElement;
      const vars = extractVariables(textEl.text);
      vars.forEach((v) => variables.add(v));

      return {
        ...base,
        text: textEl.text,
        fontSize: textEl.fontSize,
        color: textEl.color,
        fontFamily: textEl.fontFamily || "Arial",
        // Variable binding for Smartly-style templating
        variableBinding:
          vars.length > 0
            ? {
                variables: vars,
                fallback: textEl.text,
              }
            : null,
      };
    }

    if (el.type === "rectangle") {
      const rectEl = el as RectangleElement;
      return {
        ...base,
        fillColor: rectEl.fillColor,
      };
    }

    return base;
  });

  return {
    version: "1.0",
    templateId: uuid(),
    createdAt: new Date().toISOString(),
    dimensions: {
      width: 1080,
      height: 1080,
      unit: "px",
    },
    elements: exportedElements,
    variables: Array.from(variables).map((v) => ({
      name: v,
      type: "text",
      required: false,
    })),
  };
};

/**
 * Export canvas to PNG
 */
export const exportToPNG = (canvas: HTMLCanvasElement): string => {
  return canvas.toDataURL("image/png");
};

/**
 * Download JSON file
 */
export const downloadJSON = (data: any, filename: string) => {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Download PNG file
 */
export const downloadPNG = (dataUrl: string, filename: string) => {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
