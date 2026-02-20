import { create } from 'zustand';

interface GameProgressState {
  collectedItems: number;
  solvedProblems: number[];
  hasWon: boolean;
  hasLost: boolean;
  incrementCollectedItems: () => void;
  addSolvedProblem: (problemId: number) => void;
  setHasWon: (won: boolean) => void;
  setHasLost: (lost: boolean) => void;
  reset: () => void;
}

export const useGameProgressStore = create<GameProgressState>((set) => ({
  collectedItems: 0,
  solvedProblems: [],
  hasWon: false,
  hasLost: false,
  incrementCollectedItems: () => set((state) => ({ collectedItems: state.collectedItems + 1 })),
  addSolvedProblem: (problemId) =>
    set((state) => ({
      solvedProblems: [...state.solvedProblems, problemId],
    })),
  setHasWon: (won) => set({ hasWon: won }),
  setHasLost: (lost) => set({ hasLost: lost }),
  reset: () =>
    set({
      collectedItems: 0,
      solvedProblems: [],
      hasWon: false,
      hasLost: false,
    }),
}));
