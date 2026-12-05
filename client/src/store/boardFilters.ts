import { create } from 'zustand'

type BoardFilters = {
  hideDone: boolean
  toggleHideDone: () => void
}

export const useBoardFiltersStore = create<BoardFilters>((set) => ({
  hideDone: false,
  toggleHideDone: () => set((state) => ({ hideDone: !state.hideDone })),
}))
