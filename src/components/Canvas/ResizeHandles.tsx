import React, { useState, useEffect, useRef } from "react";
import { useEditorStore } from "../../store/editorStore";
import type { CanvasElement } from "../../types";
import { transformDeltaToLocal, getHandleCursor } from "../../utils/geometry";

interface ResizeHandlesProps {
  element: CanvasElement;
}

export const ResizeHandles: React.FC<ResizeHandlesProps> = ({ element }) => {
  const { updateElement, saveHistory } = useEditorStore();
  const [isResizing, setIsResizing] = useState(false);
  const [activeHandle, setActiveHandle] = useState<string | null>(null);

  // Store initial values when resize starts
  const startState = useRef({
    mouseX: 0,
    mouseY: 0,
    elementX: element.x,
    elementY: element.y,
    width: element.width,
    height: element.height,
    rotation: element.rotation,
  });

  const handles = [
    { id: "nw", x: 0, y: 0 },
    { id: "n", x: 50, y: 0 },
    { id: "ne", x: 100, y: 0 },
    { id: "e", x: 100, y: 50 },
    { id: "se", x: 100, y: 100 },
    { id: "s", x: 50, y: 100 },
    { id: "sw", x: 0, y: 100 },
    { id: "w", x: 0, y: 50 },
  ];

  const handleMouseDown = (e: React.MouseEvent, handleId: string) => {
    e.stopPropagation();
    e.preventDefault();

    setIsResizing(true);
    setActiveHandle(handleId);

    startState.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      elementX: element.x,
      elementY: element.y,
      width: element.width,
      height: element.height,
      rotation: element.rotation,
    };
  };

  useEffect(() => {
    if (!isResizing || !activeHandle) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { mouseX, mouseY, elementX, elementY, width, height, rotation } =
        startState.current;

      // Calculate mouse delta in screen space
      const deltaX = e.clientX - mouseX;
      const deltaY = e.clientY - mouseY;

      // Transform to local space (accounting for rotation)
      const localDelta = transformDeltaToLocal(deltaX, deltaY, rotation);
      const dX = localDelta.x;
      const dY = localDelta.y;

      let newWidth = width;
      let newHeight = height;
      let newX = elementX;
      let newY = elementY;

      // Handle different resize directions
      switch (activeHandle) {
        case "se": // Southeast - bottom-right (default resize)
          newWidth = Math.max(20, width + dX);
          newHeight = Math.max(20, height + dY);
          break;

        case "nw": // Northwest - top-left (move + resize)
          newWidth = Math.max(20, width - dX);
          newHeight = Math.max(20, height - dY);
          newX = elementX + (width - newWidth);
          newY = elementY + (height - newHeight);
          break;

        case "ne": // Northeast - top-right
          newWidth = Math.max(20, width + dX);
          newHeight = Math.max(20, height - dY);
          newY = elementY + (height - newHeight);
          break;

        case "sw": // Southwest - bottom-left
          newWidth = Math.max(20, width - dX);
          newHeight = Math.max(20, height + dY);
          newX = elementX + (width - newWidth);
          break;

        case "e": // East - right only
          newWidth = Math.max(20, width + dX);
          break;

        case "w": // West - left only (move + resize width)
          newWidth = Math.max(20, width - dX);
          newX = elementX + (width - newWidth);
          break;

        case "s": // South - bottom only
          newHeight = Math.max(20, height + dY);
          break;

        case "n": // North - top only (move + resize height)
          newHeight = Math.max(20, height - dY);
          newY = elementY + (height - newHeight);
          break;
      }

      updateElement(element.id, {
        x: newX,
        y: newY,
        width: newWidth,
        height: newHeight,
      });
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      setActiveHandle(null);
      saveHistory(); // Save state for undo
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isResizing, activeHandle, element.id, updateElement, saveHistory]);

  // Calculate handle position in screen space
  // Note: Handles rotate with the element via CSS
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        left: element.x,
        top: element.y,
        width: element.width,
        height: element.height,
        transform: `rotate(${element.rotation}deg)`,
        transformOrigin: "center center",
      }}
    >
      {handles.map((handle) => (
        <div
          key={handle.id}
          className="absolute w-3 h-3 bg-white border-2 border-blue-500 rounded-full pointer-events-auto hover:bg-blue-100 hover:scale-110 transition-transform"
          style={{
            left: `calc(${handle.x}% - 6px)`,
            top: `calc(${handle.y}% - 6px)`,
            cursor: getHandleCursor(handle.id, element.rotation),
            zIndex: 10,
          }}
          onMouseDown={(e) => handleMouseDown(e, handle.id)}
        />
      ))}

      {/* Rotation handle */}
      <div
        className="absolute w-3 h-3 bg-blue-500 rounded-full pointer-events-auto hover:scale-110 transition-transform"
        style={{
          left: "calc(50% - 6px)",
          top: "-20px",
          cursor: "grab",
        }}
        title="Rotate (Drag to rotate - advanced)"
      />
    </div>
  );
};
