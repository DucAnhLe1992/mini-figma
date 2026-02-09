import React from "react";
import { useEditorStore } from "../../store/editorStore";
import type { TextElement, RectangleElement } from "../../types";

export const PropertiesPanel: React.FC = () => {
  const { selectedId, elements, updateElement } = useEditorStore();

  const element = elements.find((el) => el.id === selectedId);

  if (!element) {
    return (
      <div className="w-64 bg-white border-l border-gray-200 p-4 h-full">
        <p className="text-gray-400 text-sm text-center mt-8">
          Select an element to edit properties
        </p>
      </div>
    );
  }

  const isText = element.type === "text";
  const textEl = isText ? (element as TextElement) : null;
  const rectEl = !isText ? (element as RectangleElement) : null;

  return (
    <div className="w-64 bg-white border-l border-gray-200 h-full overflow-y-auto">
      <div className="p-4 border-b border-gray-200">
        <h2 className="font-semibold text-gray-800">Properties</h2>
        <p className="text-xs text-gray-500 capitalize">{element.type}</p>
      </div>

      <div className="p-4 space-y-4">
        {/* Position */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-gray-600 uppercase">
            Position
          </label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-gray-500">X</label>
              <input
                type="number"
                value={Math.round(element.x)}
                onChange={(e) =>
                  updateElement(element.id, { x: Number(e.target.value) })
                }
                className="w-full px-2 py-1 text-sm border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500">Y</label>
              <input
                type="number"
                value={Math.round(element.y)}
                onChange={(e) =>
                  updateElement(element.id, { y: Number(e.target.value) })
                }
                className="w-full px-2 py-1 text-sm border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Size */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-gray-600 uppercase">
            Size
          </label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-gray-500">Width</label>
              <input
                type="number"
                value={Math.round(element.width)}
                onChange={(e) =>
                  updateElement(element.id, { width: Number(e.target.value) })
                }
                className="w-full px-2 py-1 text-sm border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500">Height</label>
              <input
                type="number"
                value={Math.round(element.height)}
                onChange={(e) =>
                  updateElement(element.id, { height: Number(e.target.value) })
                }
                className="w-full px-2 py-1 text-sm border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Rotation */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-gray-600 uppercase">
            Rotation
          </label>
          <input
            type="range"
            min="-180"
            max="180"
            value={element.rotation}
            onChange={(e) =>
              updateElement(element.id, { rotation: Number(e.target.value) })
            }
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>-180°</span>
            <span>{element.rotation}°</span>
            <span>180°</span>
          </div>
        </div>

        {/* Text-specific properties */}
        {textEl && (
          <>
            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-600 uppercase">
                Text Content
              </label>
              <textarea
                value={textEl.text}
                onChange={(e) =>
                  updateElement(element.id, { text: e.target.value })
                }
                className="w-full px-2 py-1 text-sm border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-600 uppercase">
                Typography
              </label>
              <div>
                <label className="text-xs text-gray-500">Size</label>
                <input
                  type="number"
                  value={textEl.fontSize}
                  onChange={(e) =>
                    updateElement(element.id, {
                      fontSize: Number(e.target.value),
                    })
                  }
                  className="w-full px-2 py-1 text-sm border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs text-gray-500">Color</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={textEl.color}
                    onChange={(e) =>
                      updateElement(element.id, { color: e.target.value })
                    }
                    className="h-8 w-8 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={textEl.color}
                    onChange={(e) =>
                      updateElement(element.id, { color: e.target.value })
                    }
                    className="flex-1 px-2 py-1 text-sm border rounded font-mono uppercase"
                  />
                </div>
              </div>
            </div>
          </>
        )}

        {/* Rectangle-specific properties */}
        {rectEl && (
          <div className="space-y-2">
            <label className="text-xs font-medium text-gray-600 uppercase">
              Fill
            </label>
            <div className="flex gap-2">
              <input
                type="color"
                value={rectEl.fillColor}
                onChange={(e) =>
                  updateElement(element.id, { fillColor: e.target.value })
                }
                className="h-8 w-8 rounded cursor-pointer"
              />
              <input
                type="text"
                value={rectEl.fillColor}
                onChange={(e) =>
                  updateElement(element.id, { fillColor: e.target.value })
                }
                className="flex-1 px-2 py-1 text-sm border rounded font-mono uppercase"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
