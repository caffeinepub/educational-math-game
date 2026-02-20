import { create } from 'zustand';

interface AICharacterState {
  isActive: boolean;
  position: [number, number, number];
  speed: number;
  activate: () => void;
  setPosition: (position: [number, number, number]) => void;
  reset: () => void;
}

export const useAICharacterStore = create<AICharacterState>((set) => ({
  isActive: false,
  position: [0, 1.6, -15],
  speed: 3,
  activate: () => set({ isActive: true }),
  setPosition: (position) => set({ position }),
  reset: () =>
    set({
      isActive: false,
      position: [0, 1.6, -15],
    }),
}));
