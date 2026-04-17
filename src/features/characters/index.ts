/**
 * Characters Feature
 *
 * Demonstrates real API integration with the Rick and Morty API.
 * Shows filtering, pagination, loading states, and error handling.
 */

// API hooks
export { useCharacter, useCharacters } from './api/queries';
// Components
export { CharacterCard } from './components/character-card';
export { CharacterDetail } from './components/character-detail';
export { CharacterFilters } from './components/character-filters';
export { CharacterList } from './components/character-list';

// Custom hooks
export { useCharacterFilters, useCharacterPagination } from './hooks';

// Types
export type { Character, CharactersFilter, CharactersResponse } from './types';
