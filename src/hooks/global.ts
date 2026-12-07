import { create } from "zustand";

interface AppState {
  viewPort: boolean;
  setViewPort: (value: boolean) => void;

  animateEdges: boolean;
  setAnimateEdges: (value: boolean) => void;

  selectedCardId: string | null;
  setSelectedCardId: (id: string | null) => void;
}

export const useAppState = create<AppState>((set) => ({
  viewPort: false,
  setViewPort: (value: boolean) => set(() => ({ viewPort: value })),

  animateEdges: true,
  setAnimateEdges: (value: boolean) => set(() => ({ animateEdges: value })),

  selectedCardId: null,
  setSelectedCardId: (id: string | null) => set(() => ({ selectedCardId: id })),
}));
