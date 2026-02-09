import React, { useState } from "react";
import { useEditorStore } from "../../store/editorStore";
import {
  exportAdTemplate,
  exportToPNG,
  downloadJSON,
  downloadPNG,
} from "../../utils/export";
import { ExportCanvas } from "../Canvas/ExportCanvas";

export const Toolbar: React.FC = () => {
  const {
    addElement,
    undo,
    redo,
    historyIndex,
    history,
    elements,
    deleteElement,
    selectedId,
  } = useEditorStore();

  const [exportTrigger, setExportTrigger] = useState(false);

  const handleExportJSON = () => {
    const data = exportAdTemplate(elements);
    downloadJSON(data, `smartly-template-${Date.now()}.json`);
  };

  const handleExportPNG = () => {
    setExportTrigger(true);
  };

  const onCanvasExport = (canvas: HTMLCanvasElement) => {
    const dataUrl = exportToPNG(canvas);
    downloadPNG(dataUrl, `creative-${Date.now()}.png`);
    setExportTrigger(false); // Reset trigger
  };

  const handleAddText = () => {
    addElement({
      type: "text",
      x: 100,
      y: 100,
      width: 100,
      height: 30,
      rotation: 0,
      text: "New Text",
      fontSize: 16,
      color: "#000000",
    });
  };

  const handleAddRect = () => {
    addElement({
      type: "rectangle",
      x: 100,
      y: 100,
      width: 100,
      height: 100,
      rotation: 0,
      fillColor: "#3b82f6",
    });
  };

  const handleDelete = () => {
    if (selectedId) {
      deleteElement(selectedId);
    }
  };

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  return (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center px-4 gap-2 shadow-sm">
      <div className="flex items-center gap-2 mr-4">
        <h1 className="font-bold text-lg text-gray-800">Mini Figma</h1>
      </div>

      <div className="h-6 w-px bg-gray-300 mx-2" />

      {/* Add buttons */}
      <button
        onClick={handleAddText}
        className="px-3 py-2 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition text-sm font-medium"
      >
        + Text
      </button>

      <button
        onClick={handleAddRect}
        className="px-3 py-2 bg-gray-50 text-gray-700 rounded hover:bg-gray-100 transition text-sm font-medium"
      >
        + Rectangle
      </button>

      <div className="h-6 w-px bg-gray-300 mx-2" />

      {/* Undo/Redo */}
      <button
        onClick={undo}
        disabled={!canUndo}
        className={`px-3 py-2 rounded text-sm ${canUndo ? "hover:bg-gray-100 text-gray-700" : "text-gray-300 cursor-not-allowed"}`}
        title="Undo (Ctrl+Z)"
      >
        ↩ Undo
      </button>

      <button
        onClick={redo}
        disabled={!canRedo}
        className={`px-3 py-2 rounded text-sm ${canRedo ? "hover:bg-gray-100 text-gray-700" : "text-gray-300 cursor-not-allowed"}`}
        title="Redo (Ctrl+Shift+Z)"
      >
        ↪ Redo
      </button>

      <div className="h-6 w-px bg-gray-300 mx-2" />

      {/* Delete */}
      <button
        onClick={handleDelete}
        disabled={!selectedId}
        className={`px-3 py-2 rounded text-sm ${selectedId ? "hover:bg-red-50 text-red-600" : "text-gray-300 cursor-not-allowed"}`}
        title="Delete (Del)"
      >
        🗑 Delete
      </button>

      <div className="flex-1" />

      {/* Stats */}
      <div className="text-xs text-gray-500">{elements.length} elements</div>

      <div className="h-6 w-px bg-gray-300 mx-2" />

      {/* Export Buttons */}
      <button
        onClick={handleExportJSON}
        className="px-3 py-2 bg-green-50 text-green-700 rounded hover:bg-green-100 transition text-sm font-medium"
        title="Export Smartly Template JSON"
      >
        ⬇ JSON
      </button>

      <button
        onClick={handleExportPNG}
        className="px-3 py-2 bg-purple-50 text-purple-700 rounded hover:bg-purple-100 transition text-sm font-medium"
        title="Export PNG"
      >
        ⬇ PNG
      </button>

      {/* Hidden canvas for PNG export */}
      <ExportCanvas onExport={onCanvasExport} trigger={exportTrigger} />
    </div>
  );
};
