import { useCharactersStore } from '../stores/characters-store';

/**
 * Custom hook for managing character filters
 */
export function useCharacterFilters() {
  const filters = useCharactersStore((state) => state.filters);
  const setFilters = useCharactersStore((state) => state.setFilters);
  const resetFilters = useCharactersStore((state) => state.resetFilters);

  return {
    filters,
    setFilters,
    resetFilters,
  };
}

/**
 * Custom hook for managing pagination
 */
export function useCharacterPagination() {
  const currentPage = useCharactersStore((state) => state.currentPage);
  const setPage = useCharactersStore((state) => state.setPage);

  return {
    currentPage,
    setPage,
  };
}
