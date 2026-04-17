#!/usr/bin/env bun

/**
 * Feature Scaffolding Script
 *
 * Creates a new feature module with the complete directory structure
 * and template files following the bulletproof-react pattern.
 *
 * Usage: bun run create-feature my-feature
 */

import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const featureName = process.argv[2];

if (!featureName) {
  console.error('❌ Error: Feature name is required');
  console.log('\nUsage: bun run create-feature <feature-name>');
  console.log('Example: bun run create-feature user-profile');
  process.exit(1);
}

// Convert kebab-case to PascalCase
function toPascalCase(str: string): string {
  return str
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
}

// Convert kebab-case to camelCase
function toCamelCase(str: string): string {
  const pascal = toPascalCase(str);
  return pascal.charAt(0).toLowerCase() + pascal.slice(1);
}

const featureNamePascal = toPascalCase(featureName);
const featureNameCamel = toCamelCase(featureName);
const featurePath = join(process.cwd(), 'app', 'features', featureName);

// Check if feature already exists
if (existsSync(featurePath)) {
  console.error(`❌ Error: Feature "${featureName}" already exists`);
  process.exit(1);
}

console.log(`🚀 Creating feature: ${featureName}`);

// Create directory structure
const directories = [
  featurePath,
  join(featurePath, 'api'),
  join(featurePath, 'components'),
  join(featurePath, 'hooks'),
  join(featurePath, 'stores'),
  join(featurePath, 'types'),
];

// Template files
const templates = {
  // Types
  'types/index.ts': `// ${featureNamePascal} types
export interface ${featureNamePascal}Item {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface Create${featureNamePascal}Input {
  name: string;
  description: string;
}

export interface Update${featureNamePascal}Input extends Partial<Create${featureNamePascal}Input> {
  id: string;
}

export interface ${featureNamePascal}ListResponse {
  items: ${featureNamePascal}Item[];
  total: number;
  page: number;
  pageSize: number;
}
`,

  // API
  'api/queries.ts': `import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient, queryKeys } from '@/lib/api-client';
import type {
  ${featureNamePascal}Item,
  Create${featureNamePascal}Input,
  Update${featureNamePascal}Input,
  ${featureNamePascal}ListResponse,
} from '../types';

// Extend query keys
declare module '@/lib/api-client' {
  interface QueryKeys {
    ${featureNameCamel}s: () => readonly [string, string];
    ${featureNameCamel}: (id: string) => readonly [string, string, string];
  }
}

// Add to queryKeys in api-client.ts:
// ${featureNameCamel}s: () => [...queryKeys.all, '${featureNameCamel}s'] as const,
// ${featureNameCamel}: (id: string) => [...queryKeys.${featureNameCamel}s(), id] as const,

// API functions
const ${featureNameCamel}Api = {
  getAll: async (): Promise<${featureNamePascal}ListResponse> => {
    return apiClient.get<${featureNamePascal}ListResponse>('/${featureName}s');
  },

  getById: async (id: string): Promise<${featureNamePascal}Item> => {
    return apiClient.get<${featureNamePascal}Item>(\`/${featureName}s/\${id}\`);
  },

  create: async (data: Create${featureNamePascal}Input): Promise<${featureNamePascal}Item> => {
    return apiClient.post<${featureNamePascal}Item>('/${featureName}s', data);
  },

  update: async ({ id, ...data }: Update${featureNamePascal}Input): Promise<${featureNamePascal}Item> => {
    return apiClient.patch<${featureNamePascal}Item>(\`/${featureName}s/\${id}\`, data);
  },

  delete: async (id: string): Promise<void> => {
    return apiClient.delete<void>(\`/${featureName}s/\${id}\`);
  },
};

// Query hooks
export function use${featureNamePascal}s() {
  return useQuery({
    queryKey: queryKeys.${featureNameCamel}s(),
    queryFn: ${featureNameCamel}Api.getAll,
  });
}

export function use${featureNamePascal}(id: string, enabled = true) {
  return useQuery({
    queryKey: queryKeys.${featureNameCamel}(id),
    queryFn: () => ${featureNameCamel}Api.getById(id),
    enabled: enabled && !!id,
  });
}

// Mutation hooks
export function useCreate${featureNamePascal}() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ${featureNameCamel}Api.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.${featureNameCamel}s() });
    },
  });
}

export function useUpdate${featureNamePascal}() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ${featureNameCamel}Api.update,
    onSuccess: (data) => {
      queryClient.setQueryData(queryKeys.${featureNameCamel}(data.id), data);
      queryClient.invalidateQueries({ queryKey: queryKeys.${featureNameCamel}s() });
    },
  });
}

export function useDelete${featureNamePascal}() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ${featureNameCamel}Api.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.${featureNameCamel}s() });
    },
  });
}
`,

  // Store
  'stores/store.ts': `import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface ${featureNamePascal}State {
  selectedId: string | null;
  filter: string;
}

interface ${featureNamePascal}Actions {
  setSelectedId: (id: string | null) => void;
  setFilter: (filter: string) => void;
  reset: () => void;
}

type ${featureNamePascal}Store = ${featureNamePascal}State & ${featureNamePascal}Actions;

const initialState: ${featureNamePascal}State = {
  selectedId: null,
  filter: 'all',
};

/**
 * ${featureNamePascal} feature store
 * 
 * Manages UI state for the ${featureName} feature.
 */
export const use${featureNamePascal}Store = create<${featureNamePascal}Store>()(
  devtools(
    (set) => ({
      ...initialState,

      setSelectedId: (id) =>
        set({ selectedId: id }, false, 'setSelectedId'),

      setFilter: (filter) =>
        set({ filter }, false, 'setFilter'),

      reset: () => set(initialState, false, 'reset'),
    }),
    { name: '${featureNamePascal} Store' },
  ),
);
`,

  // Hooks
  'hooks/index.ts': `import { use${featureNamePascal}Store } from '../stores/store';

/**
 * Custom hook for managing ${featureName} selection
 */
export function use${featureNamePascal}Selection() {
  const selectedId = use${featureNamePascal}Store((state) => state.selectedId);
  const setSelectedId = use${featureNamePascal}Store((state) => state.setSelectedId);

  return {
    selectedId,
    setSelectedId,
    hasSelection: selectedId !== null,
    clearSelection: () => setSelectedId(null),
  };
}

/**
 * Custom hook for managing ${featureName} filter
 */
export function use${featureNamePascal}Filter() {
  const filter = use${featureNamePascal}Store((state) => state.filter);
  const setFilter = use${featureNamePascal}Store((state) => state.setFilter);

  return {
    filter,
    setFilter,
  };
}
`,

  // Component
  'components/card.tsx': `import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { ${featureNamePascal}Item } from '../types';

interface ${featureNamePascal}CardProps {
  item: ${featureNamePascal}Item;
  onSelect?: (id: string) => void;
}

export function ${featureNamePascal}Card({ item, onSelect }: ${featureNamePascal}CardProps) {
  return (
    <Card
      className="cursor-pointer hover:border-primary transition-colors"
      onClick={() => onSelect?.(item.id)}
    >
      <CardHeader>
        <CardTitle>{item.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{item.description}</p>
        <p className="text-xs text-muted-foreground mt-2">
          Created: {new Date(item.createdAt).toLocaleDateString()}
        </p>
      </CardContent>
    </Card>
  );
}
`,

  // List component
  'components/list.tsx': `import { use${featureNamePascal}s } from '../api/queries';
import { use${featureNamePascal}Selection } from '../hooks';
import { ${featureNamePascal}Card } from './card';

export function ${featureNamePascal}List() {
  const { data, isLoading, isError, error } = use${featureNamePascal}s();
  const { setSelectedId } = use${featureNamePascal}Selection();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center p-8">
        <p className="text-destructive">
          Error: {error?.message}
        </p>
      </div>
    );
  }

  if (!data?.items.length) {
    return (
      <div className="flex items-center justify-center p-8">
        <p className="text-muted-foreground">No items found</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {data.items.map((item) => (
        <${featureNamePascal}Card key={item.id} item={item} onSelect={setSelectedId} />
      ))}
    </div>
  );
}
`,

  // Index (public API)
  'index.ts': `/**
 * ${featureNamePascal} Feature
 * 
 * Public API for the ${featureName} feature module.
 */

// Components
export { ${featureNamePascal}Card } from './components/card';
export { ${featureNamePascal}List } from './components/list';

// API hooks
export {
  use${featureNamePascal}s,
  use${featureNamePascal},
  useCreate${featureNamePascal},
  useUpdate${featureNamePascal},
  useDelete${featureNamePascal},
} from './api/queries';

// Custom hooks
export { use${featureNamePascal}Selection, use${featureNamePascal}Filter } from './hooks';

// Types
export type {
  ${featureNamePascal}Item,
  Create${featureNamePascal}Input,
  Update${featureNamePascal}Input,
  ${featureNamePascal}ListResponse,
} from './types';
`,
};

async function createFeature() {
  try {
    // Create directories
    for (const dir of directories) {
      await mkdir(dir, { recursive: true });
    }

    // Create files
    for (const [file, content] of Object.entries(templates)) {
      const filePath = join(featurePath, file);
      await writeFile(filePath, content, 'utf-8');
    }

    console.log('✅ Feature created successfully!\n');
    console.log('📁 Created files:');
    for (const file of Object.keys(templates)) {
      console.log(`   - src/features/${featureName}/${file}`);
    }

    console.log('\n📝 Next steps:');
    console.log(`   1. Add query keys to src/lib/api-client.ts:`);
    console.log(
      `      ${featureNameCamel}s: () => [...queryKeys.all, '${featureNameCamel}s'] as const,`,
    );
    console.log(
      `      ${featureNameCamel}: (id: string) => [...queryKeys.${featureNameCamel}s(), id] as const,`,
    );
    console.log(`   2. Import and use the feature in your routes`);
    console.log(`   3. Customize the generated templates as needed\n`);
  } catch (error) {
    console.error('❌ Error creating feature:', error);
    process.exit(1);
  }
}

createFeature();
