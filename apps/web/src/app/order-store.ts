import { create } from 'zustand';

interface Selection {
  selectedIds: number[];
  toggle: (id: number) => void;
  clearSelection: () => void;
}

export const useOrderStore = create<Selection>((set) => ({
  selectedIds: [],
  toggle: (id) =>
    set(({ selectedIds }) => ({
      selectedIds: selectedIds.includes(id)
        ? selectedIds.filter((value) => value !== id)
        : [...selectedIds, id],
    })),
  clearSelection: () => set({ selectedIds: [] }),
}));
