import React from "react";
import { useEditorStore } from "../../store/editorStore";

export const LayersPanel: React.FC = () => {
  const { elements, selectedId, selectElement, deleteElement } =
    useEditorStore();

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-full">
      <div className="p-4 border-b border-gray-200">
        <h2 className="font-semibold text-gray-800">Layers</h2>
        <p className="text-xs text-gray-500 mt-1">{elements.length} elements</p>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {[...elements].reverse().map((element, index) => {
          const isSelected = selectedId === element.id;
          const actualIndex = elements.length - 1 - index;

          return (
            <div
              key={element.id}
              onClick={() => selectElement(element.id)}
              className={`flex items-center gap-3 p-2 rounded cursor-pointer text-sm group ${
                isSelected
                  ? "bg-blue-50 border border-blue-200"
                  : "hover:bg-gray-50 border border-transparent"
              }`}
            >
              {/* Icon based on type */}
              <span className="text-lg">
                {element.type === "text" ? "📝" : "⬜"}
              </span>

              {/* Name */}
              <div className="flex-1 min-w-0">
                <p
                  className={`font-medium truncate ${isSelected ? "text-blue-700" : "text-gray-700"}`}
                >
                  {element.type === "text"
                    ? element.text || "Text"
                    : "Rectangle"}
                </p>
                <p className="text-xs text-gray-400">
                  {Math.round(element.width)} × {Math.round(element.height)}
                </p>
              </div>

              {/* Delete button (visible on hover or selected) */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteElement(element.id);
                }}
                className={`opacity-0 group-hover:opacity-100 p-1 hover:bg-red-50 text-red-500 rounded ${
                  isSelected ? "opacity-100" : ""
                }`}
                title="Delete"
              >
                ×
              </button>
            </div>
          );
        })}

        {elements.length === 0 && (
          <div className="text-center text-gray-400 text-sm mt-8">
            No layers yet
          </div>
        )}
      </div>
    </div>
  );
};
