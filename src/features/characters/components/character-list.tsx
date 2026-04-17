import { Button } from '@/components/ui/button';
import { useCharacters } from '../api/queries';
import { useCharacterFilters, useCharacterPagination } from '../hooks';
import { CharacterCard } from './character-card';
import { CharacterFilters } from './character-filters';

interface CharacterListProps {
  onCharacterSelect?: (id: number) => void;
}

export function CharacterList({ onCharacterSelect }: CharacterListProps) {
  const { filters } = useCharacterFilters();
  const { currentPage, setPage } = useCharacterPagination();

  const { data, isLoading, isError, error } = useCharacters({
    ...filters,
    page: currentPage,
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <CharacterFilters />
        <div className="flex items-center justify-center p-12">
          <div className="text-center space-y-3">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
            <p className="text-muted-foreground">Loading characters...</p>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-6">
        <CharacterFilters />
        <div className="flex items-center justify-center p-12">
          <div className="text-center space-y-3">
            <p className="text-destructive text-lg font-semibold">Oops! Something went wrong</p>
            <p className="text-muted-foreground">
              {error instanceof Error ? error.message : 'Failed to load characters'}
            </p>
            <p className="text-sm text-muted-foreground">
              Try adjusting your filters or refresh the page
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!data?.results.length) {
    return (
      <div className="space-y-6">
        <CharacterFilters />
        <div className="flex items-center justify-center p-12">
          <div className="text-center space-y-3">
            <p className="text-lg font-semibold">No characters found</p>
            <p className="text-muted-foreground">Try different search filters</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <CharacterFilters />

      {/* Results Info */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {data.results.length} of {data.info.count} characters
        </p>
        <p className="text-sm text-muted-foreground">
          Page {currentPage} of {data.info.pages}
        </p>
      </div>

      {/* Character Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data.results.map((character) => (
          <CharacterCard key={character.id} character={character} onSelect={onCharacterSelect} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-4 pt-4">
        <Button
          variant="outline"
          onClick={() => setPage(currentPage - 1)}
          disabled={!data.info.prev}
        >
          Previous
        </Button>
        <span className="text-sm font-medium">
          Page {currentPage} of {data.info.pages}
        </span>
        <Button
          variant="outline"
          onClick={() => setPage(currentPage + 1)}
          disabled={!data.info.next}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
