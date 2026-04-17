import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Character } from '../types';

interface CharacterCardProps {
  character: Character;
  onSelect?: (id: number) => void;
}

const statusColors = {
  Alive: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  Dead: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  unknown: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
};

export function CharacterCard({ character, onSelect }: CharacterCardProps) {
  return (
    <Card
      className="cursor-pointer hover:border-primary transition-all hover:shadow-lg overflow-hidden"
      onClick={() => onSelect?.(character.id)}
    >
      <div className="aspect-square relative overflow-hidden bg-muted">
        <img
          src={character.image}
          alt={character.name}
          className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
        />
      </div>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="truncate">{character.name}</span>
          <span className={`text-xs px-2 py-1 rounded ${statusColors[character.status]}`}>
            {character.status}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="text-sm">
          <span className="text-muted-foreground">Species:</span>{' '}
          <span className="font-medium">{character.species}</span>
        </div>
        <div className="text-sm">
          <span className="text-muted-foreground">Location:</span>{' '}
          <span className="font-medium truncate block">{character.location.name}</span>
        </div>
      </CardContent>
    </Card>
  );
}
