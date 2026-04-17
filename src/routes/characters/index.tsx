import { createFileRoute } from '@tanstack/react-router';
import { MainLayout } from '@/components/layout';
import { CharacterList } from '@/features/characters';

export const Route = createFileRoute('/characters/')({
  component: CharactersPage,
});

function CharactersPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Rick and Morty Characters</h1>
          <p className="text-muted-foreground">
            Explore characters from the Rick and Morty universe. Try filtering by name, status,
            species, or gender!
          </p>
        </div>
        <CharacterList />
      </div>
    </MainLayout>
  );
}
