import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCharacterFilters } from '../hooks';

export function CharacterFilters() {
  const { filters, setFilters, resetFilters } = useCharacterFilters();

  return (
    <div className="space-y-4 p-4 border rounded-lg bg-card">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Filters</h3>
        <Button variant="outline" size="sm" onClick={resetFilters}>
          Reset
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium">
            Name
          </label>
          <Input
            id="name"
            placeholder="Search by name..."
            value={filters.name || ''}
            onChange={(e) => setFilters({ name: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="status" className="text-sm font-medium">
            Status
          </label>
          <select
            id="status"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            value={filters.status || ''}
            onChange={(e) =>
              setFilters({
                status: e.target.value as '' | 'alive' | 'dead' | 'unknown',
              })
            }
          >
            <option value="">All</option>
            <option value="alive">Alive</option>
            <option value="dead">Dead</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="species" className="text-sm font-medium">
            Species
          </label>
          <Input
            id="species"
            placeholder="e.g., Human, Alien..."
            value={filters.species || ''}
            onChange={(e) => setFilters({ species: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="gender" className="text-sm font-medium">
            Gender
          </label>
          <select
            id="gender"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            value={filters.gender || ''}
            onChange={(e) =>
              setFilters({
                gender: e.target.value as '' | 'female' | 'male' | 'genderless' | 'unknown',
              })
            }
          >
            <option value="">All</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="genderless">Genderless</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>
      </div>
    </div>
  );
}
