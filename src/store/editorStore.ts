import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { v4 as uuid } from "uuid";
import type { CanvasElement, RectangleElement, TextElement } from "../types";

interface EditorState {
  elements: CanvasElement[];
  selectedId: string | null;

  // Actions
  addElement: (
    element: Omit<TextElement, "id"> | Omit<RectangleElement, "id">,
  ) => void;
  updateElement: (id: string, updates: Partial<CanvasElement>) => void;
  deleteElement: (id: string) => void;
  selectElement: (id: string | null) => void;
  moveElement: (id: string, x: number, y: number) => void;

  // History
  history: CanvasElement[][];
  historyIndex: number;
  saveHistory: () => void;
  undo: () => void;
  redo: () => void;
}

export const useEditorStore = create<EditorState>()(
  immer((set, get) => ({
    elements: [],
    selectedId: null,
    history: [[]],
    historyIndex: 0,

    addElement: (element) => {
      const newElement = { ...element, id: uuid() } as CanvasElement;
      set((state) => {
        state.elements.push(newElement);
        state.selectedId = newElement.id;
      });
      get().saveHistory();
    },

    updateElement: (id, updates) => {
      set((state) => {
        const element = state.elements.find((el) => el.id === id);
        if (element) {
          Object.assign(element, updates);
        }
      });
    },

    moveElement: (id, x, y) => {
      set((state) => {
        const element = state.elements.find((el) => el.id === id);
        if (element) {
          element.x = x;
          element.y = y;
        }
      });
    },

    selectElement: (id) => set({ selectedId: id }),

    deleteElement: (id) => {
      set((state) => {
        state.elements = state.elements.filter((el) => el.id !== id);
        if (state.selectedId === id) state.selectedId = null;
      });
      get().saveHistory();
    },

    saveHistory: () => {
      set((state) => {
        // Clear "future" history if we're in the middle
        state.history = state.history.slice(0, state.historyIndex + 1);
        // Deep clone elements
        state.history.push(JSON.parse(JSON.stringify(state.elements)));
        state.historyIndex++;

        // Limit to 50 steps
        if (state.history.length > 50) {
          state.history.shift();
          state.historyIndex--;
        }
      });
    },

    undo: () => {
      const { historyIndex, history } = get();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        set({
          historyIndex: newIndex,
          elements: JSON.parse(JSON.stringify(history[newIndex])),
          selectedId: null,
        });
      }
    },

    redo: () => {
      const { historyIndex, history } = get();
      if (historyIndex < history.length - 1) {
        const newIndex = historyIndex + 1;
        set({
          historyIndex: newIndex,
          elements: JSON.parse(JSON.stringify(history[newIndex])),
          selectedId: null,
        });
      }
    },
  })),
);
