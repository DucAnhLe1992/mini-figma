import { useEffect } from "react";
import { Toolbar } from "./components/Toolbar/Toolbar";
import { Canvas } from "./components/Canvas/Canvas";
import { LayersPanel } from "./components/LayersPanel/LayersPanel";
import { PropertiesPanel } from "./components/PropertiesPanel/PropertiesPanel";
import { useEditorStore } from "./store/editorStore";

function App() {
  const { undo, redo, deleteElement, selectedId } = useEditorStore();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Undo: Ctrl+Z or Cmd+Z
      if ((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey) {
        e.preventDefault();
        undo();
      }

      // Redo: Ctrl+Shift+Z or Ctrl+Y
      if (
        (e.ctrlKey || e.metaKey) &&
        ((e.key === "z" && e.shiftKey) || e.key === "y")
      ) {
        e.preventDefault();
        redo();
      }

      // Delete: Delete key or Backspace (if not editing text)
      if ((e.key === "Delete" || e.key === "Backspace") && selectedId) {
        const activeElement = document.activeElement;
        if (
          !activeElement ||
          (activeElement.tagName !== "INPUT" &&
            activeElement.tagName !== "TEXTAREA")
        ) {
          e.preventDefault();
          deleteElement(selectedId);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [undo, redo, deleteElement, selectedId]);

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Toolbar />
      <div className="flex-1 flex overflow-hidden">
        <LayersPanel />
        <div className="flex-1 relative">
          <Canvas />
        </div>
        <PropertiesPanel />
      </div>
    </div>
  );
}

export default App;
