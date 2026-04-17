import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCharacter } from '../api/queries';

interface CharacterDetailProps {
  id: string;
  onBack?: () => void;
}

const statusColors = {
  Alive: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  Dead: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  unknown: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
};

export function CharacterDetail({ id, onBack }: CharacterDetailProps) {
  const { data: character, isLoading, isError, error } = useCharacter(id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="text-center space-y-3">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
          <p className="text-muted-foreground">Loading character details...</p>
        </div>
      </div>
    );
  }

  if (isError || !character) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="text-center space-y-3">
          <p className="text-destructive text-lg font-semibold">Character not found</p>
          <p className="text-muted-foreground">
            {error instanceof Error ? error.message : 'Failed to load character'}
          </p>
          {onBack && (
            <Button onClick={onBack} variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to list
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {onBack && (
        <Button onClick={onBack} variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to characters
        </Button>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {/* Image */}
        <div className="space-y-4">
          <Card className="overflow-hidden">
            <img src={character.image} alt={character.name} className="w-full h-auto" />
          </Card>
        </div>

        {/* Details */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl">{character.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <span className={`px-3 py-1 rounded text-sm ${statusColors[character.status]}`}>
                  {character.status}
                </span>
                <span className="px-3 py-1 rounded text-sm bg-primary/10 text-primary">
                  {character.species}
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Gender</p>
                  <p className="font-medium">{character.gender}</p>
                </div>

                {character.type && (
                  <div>
                    <p className="text-sm text-muted-foreground">Type</p>
                    <p className="font-medium">{character.type}</p>
                  </div>
                )}

                <div>
                  <p className="text-sm text-muted-foreground">Origin</p>
                  <p className="font-medium">{character.origin.name}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Last known location</p>
                  <p className="font-medium">{character.location.name}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Number of episodes</p>
                  <p className="font-medium">{character.episode.length}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Created</p>
                  <p className="font-medium">{new Date(character.created).toLocaleDateString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
