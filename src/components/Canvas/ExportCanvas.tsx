import React, { useRef, useEffect } from "react";
import { useEditorStore } from "../../store/editorStore";
import type { TextElement, RectangleElement } from "../../types";

interface ExportCanvasProps {
  onExport: (canvas: HTMLCanvasElement) => void;
  trigger: boolean; // When true, trigger the export
}

export const ExportCanvas: React.FC<ExportCanvasProps> = ({
  onExport,
  trigger,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { elements } = useEditorStore();

  useEffect(() => {
    if (!trigger || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear and fill white background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Render each element
    elements.forEach((el) => {
      ctx.save();

      // Transform: translate to center then rotate
      const centerX = el.x + el.width / 2;
      const centerY = el.y + el.height / 2;

      ctx.translate(centerX, centerY);
      ctx.rotate((el.rotation * Math.PI) / 180);
      ctx.translate(-el.width / 2, -el.height / 2);

      if (el.type === "rectangle") {
        const rect = el as RectangleElement;
        ctx.fillStyle = rect.fillColor;
        ctx.fillRect(0, 0, el.width, el.height);
      }

      if (el.type === "text") {
        const text = el as TextElement;
        ctx.font = `${text.fontWeight || "normal"} ${text.fontSize}px ${text.fontFamily || "Arial"}`;
        ctx.fillStyle = text.color;
        ctx.textBaseline = "top";

        // Handle simple text wrap or just render single line
        ctx.fillText(text.text, 0, 0);
      }

      ctx.restore();
    });

    onExport(canvas);
  }, [trigger, elements, onExport]);

  // Hidden canvas, standard size 1080x1080
  return (
    <canvas
      ref={canvasRef}
      width={1080}
      height={1080}
      style={{ display: "none" }}
    />
  );
};
