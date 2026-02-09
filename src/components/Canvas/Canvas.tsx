import React from "react";
import { useEditorStore } from "../../store/editorStore";
import { useDrag } from "../../hooks/useDrag";
import type { TextElement, RectangleElement } from "../../types";
import { ResizeHandles } from "./ResizeHandles";

// Component cho Text Element
const TextItem: React.FC<{ element: TextElement }> = ({ element }) => {
  const { selectedId, selectElement, moveElement, saveHistory } =
    useEditorStore();
  const isSelected = selectedId === element.id;

  const { handleMouseDown, elementRef } = useDrag((x, y) => {
    moveElement(element.id, x, y);
    saveHistory();
  });

  return (
    <div
      ref={elementRef}
      className={`absolute cursor-move select-none ${isSelected ? "ring-2 ring-blue-500" : ""}`}
      style={{
        left: element.x,
        top: element.y,
        fontSize: element.fontSize,
        color: element.color,
        fontWeight: element.fontWeight || "normal",
        fontFamily: element.fontFamily || "Arial",
        lineHeight: 1.2,
      }}
      onMouseDown={(e) => {
        selectElement(element.id);
        handleMouseDown(e, element.x, element.y);
      }}
    >
      {element.text}

      {/* Resize handles khi selected - đơn giản hóa cho Day 1 */}
      {isSelected && (
        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-blue-500 border border-white rounded-full" />
      )}
    </div>
  );
};

// Component cho Rectangle Element
const RectangleItem: React.FC<{ element: RectangleElement }> = ({
  element,
}) => {
  const { selectedId, selectElement, moveElement, saveHistory } =
    useEditorStore();
  const isSelected = selectedId === element.id;

  const { handleMouseDown, elementRef } = useDrag((x, y) => {
    moveElement(element.id, x, y);
    saveHistory();
  });

  return (
    <div
      ref={elementRef}
      className={`absolute cursor-move ${isSelected ? "ring-2 ring-blue-500" : ""}`}
      style={{
        left: element.x,
        top: element.y,
        width: element.width,
        height: element.height,
        backgroundColor: element.fillColor,
        transform: element.rotation
          ? `rotate(${element.rotation}deg)`
          : undefined,
      }}
      onMouseDown={(e) => {
        selectElement(element.id);
        handleMouseDown(e, element.x, element.y);
      }}
    >
      {isSelected && (
        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-blue-500 border border-white rounded-full" />
      )}
    </div>
  );
};

// Main Canvas component
export const Canvas: React.FC = () => {
  const { elements, selectedId, selectElement, addElement } = useEditorStore();
  const selectedElement = elements.find((el) => el.id === selectedId);

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // If click on an element, the onMouseDown above will handle it
    // If click on empty canvas, deselect
    if (e.target === e.currentTarget) {
      selectElement(null);
    }
  };

  // Add text on double click
  const handleDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    addElement({
      type: "text",
      x,
      y,
      width: 100,
      height: 30,
      rotation: 0,
      text: "New Text",
      fontSize: 16,
      color: "#000000",
    });
  };

  return (
    <div
      className="relative w-full h-full bg-gray-50 overflow-hidden"
      onClick={handleCanvasClick}
      onDoubleClick={handleDoubleClick}
    >
      {/* Simple grid background */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Render elements */}
      {elements.map((element) => {
        if (element.type === "text") {
          return <TextItem key={element.id} element={element as TextElement} />;
        }
        if (element.type === "rectangle") {
          return (
            <RectangleItem
              key={element.id}
              element={element as RectangleElement}
            />
          );
        }
        return null;
      })}

      {/* Instructions */}
      {elements.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center text-gray-400 pointer-events-none">
          <div className="text-center">
            <p className="text-lg font-medium">Double-click to add text</p>
            <p className="text-sm">Drag to move • Delete to remove</p>
          </div>
        </div>
      )}

      {selectedId && selectedElement && (
        <ResizeHandles element={selectedElement} />
      )}
    </div>
  );
};
