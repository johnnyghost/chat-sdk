import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { CharactersFilter } from '../types';

interface CharactersState {
  filters: CharactersFilter;
  currentPage: number;
}

interface CharactersActions {
  setFilters: (filters: Partial<CharactersFilter>) => void;
  setPage: (page: number) => void;
  resetFilters: () => void;
}

type CharactersStore = CharactersState & CharactersActions;

const initialState: CharactersState = {
  filters: {
    name: '',
    status: '',
    species: '',
    gender: '',
  },
  currentPage: 1,
};

/**
 * Characters feature store
 *
 * Manages filtering and pagination state for the characters list.
 */
export const useCharactersStore = create<CharactersStore>()(
  devtools(
    (set) => ({
      ...initialState,

      setFilters: (newFilters) =>
        set(
          (state) => ({
            filters: { ...state.filters, ...newFilters },
            currentPage: 1, // Reset to page 1 when filters change
          }),
          false,
          'setFilters',
        ),

      setPage: (page) => set({ currentPage: page }, false, 'setPage'),

      resetFilters: () => set(initialState, false, 'resetFilters'),
    }),
    { name: 'Characters Store' },
  ),
);
