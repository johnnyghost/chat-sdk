import { useQuery } from '@tanstack/react-query';
import type { Character, CharactersFilter, CharactersResponse } from '../types';

const API_BASE = 'https://rickandmortyapi.com/api';

// API functions
const charactersApi = {
  getAll: async (filters: CharactersFilter = {}): Promise<CharactersResponse> => {
    const params = new URLSearchParams();

    if (filters.name) params.append('name', filters.name);
    if (filters.status) params.append('status', filters.status);
    if (filters.species) params.append('species', filters.species);
    if (filters.gender) params.append('gender', filters.gender);
    if (filters.page) params.append('page', filters.page.toString());

    const response = await fetch(`${API_BASE}/character?${params.toString()}`);

    if (!response.ok) {
      throw new Error('Failed to fetch characters');
    }

    return response.json();
  },

  getById: async (id: string): Promise<Character> => {
    const response = await fetch(`${API_BASE}/character/${id}`);

    if (!response.ok) {
      throw new Error('Failed to fetch character');
    }

    return response.json();
  },
};

// Query hooks
export function useCharacters(filters: CharactersFilter = {}) {
  return useQuery({
    queryKey: ['characters', filters],
    queryFn: () => charactersApi.getAll(filters),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useCharacter(id: string, enabled = true) {
  return useQuery({
    queryKey: ['character', id],
    queryFn: () => charactersApi.getById(id),
    enabled: enabled && !!id,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
