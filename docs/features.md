# Feature Development Guide

This guide explains how to create and organize features in this boilerplate, following the bulletproof-react architecture pattern.

## What is a Feature?

A feature is a self-contained module that represents a specific business capability or domain concept. Examples:
- User authentication
- Product catalog
- Shopping cart
- Comments system
- Dashboard analytics

## Feature Structure

Each feature follows this structure:

```
src/features/{feature-name}/
├── api/             # API calls and TanStack Query hooks
│   └── queries.ts
├── components/      # Feature-specific components
│   ├── component-a.tsx
│   └── component-b.tsx
├── hooks/           # Feature-specific custom hooks
│   └── index.ts
├── stores/          # Feature-specific Zustand stores
│   └── feature-store.ts
├── types/           # Feature-specific TypeScript types
│   └── index.ts
└── index.ts         # Public API - what gets exported
```

## Creating a New Feature

### Automated Way

Use the provided script:

```bash
bun run create-feature my-feature
```

This scaffolds the complete feature structure with examples.

### Manual Way

1. Create the feature directory:
```bash
mkdir -p src/features/my-feature/{api,components,hooks,stores,types}
```

2. Create the necessary files following the templates in the example feature.

## Feature Guidelines

### 1. API Layer (`api/`)

**Purpose**: Centralize all API calls and create TanStack Query hooks.

```typescript
// src/features/my-feature/api/queries.ts
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiClient, queryKeys } from '@/lib/api-client';
import type { MyFeatureItem } from '../types';

// API functions
const myFeatureApi = {
  getAll: async (): Promise<MyFeatureItem[]> => {
    return apiClient.get('/my-features');
  },
  
  getById: async (id: string): Promise<MyFeatureItem> => {
    return apiClient.get(`/my-features/${id}`);
  },
  
  create: async (data: CreateInput): Promise<MyFeatureItem> => {
    return apiClient.post('/my-features', data);
  },
};

// Query hooks
export function useMyFeatures() {
  return useQuery({
    queryKey: queryKeys.myFeatures(),
    queryFn: myFeatureApi.getAll,
  });
}

// Mutation hooks
export function useCreateMyFeature() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: myFeatureApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ 
        queryKey: queryKeys.myFeatures() 
      });
    },
  });
}
```

**Best Practices:**
- Keep API functions separate from hooks
- Use the query key factory pattern
- Handle optimistic updates for better UX
- Add proper TypeScript types
- Document complex queries

### 2. Components (`components/`)

**Purpose**: UI components specific to the feature.

```typescript
// src/features/my-feature/components/my-feature-card.tsx
import { Card } from '@/components/ui/card';
import type { MyFeatureItem } from '../types';

interface MyFeatureCardProps {
  item: MyFeatureItem;
  onSelect?: (id: string) => void;
}

export function MyFeatureCard({ item, onSelect }: MyFeatureCardProps) {
  return (
    <Card onClick={() => onSelect?.(item.id)}>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </Card>
  );
}
```

**Best Practices:**
- Keep components focused and simple
- Use TypeScript props interfaces
- Extract business logic to hooks
- Make components reusable within the feature
- Don't export unless needed outside feature

### 3. Hooks (`hooks/`)

**Purpose**: Encapsulate feature-specific logic and state.

```typescript
// src/features/my-feature/hooks/index.ts
import { useState, useCallback } from 'react';
import { useMyFeatureStore } from '../stores/my-feature-store';

export function useMyFeatureSelection() {
  const selectedId = useMyFeatureStore((state) => state.selectedId);
  const setSelectedId = useMyFeatureStore((state) => state.setSelectedId);
  
  const clearSelection = useCallback(() => {
    setSelectedId(null);
  }, [setSelectedId]);
  
  return {
    selectedId,
    setSelectedId,
    clearSelection,
    hasSelection: selectedId !== null,
  };
}
```

**Best Practices:**
- Name hooks with `use` prefix
- Keep hooks focused on one concern
- Return objects for better API clarity
- Document complex hooks
- Test hooks independently

### 4. Stores (`stores/`)

**Purpose**: Manage feature-specific client state with Zustand.

```typescript
// src/features/my-feature/stores/my-feature-store.ts
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface MyFeatureState {
  selectedId: string | null;
  filter: string;
}

interface MyFeatureActions {
  setSelectedId: (id: string | null) => void;
  setFilter: (filter: string) => void;
  reset: () => void;
}

const initialState: MyFeatureState = {
  selectedId: null,
  filter: 'all',
};

export const useMyFeatureStore = create<MyFeatureState & MyFeatureActions>()(
  devtools(
    (set) => ({
      ...initialState,
      
      setSelectedId: (id) => 
        set({ selectedId: id }, false, 'setSelectedId'),
      
      setFilter: (filter) => 
        set({ filter }, false, 'setFilter'),
      
      reset: () => 
        set(initialState, false, 'reset'),
    }),
    { name: 'My Feature Store' }
  )
);
```

**Best Practices:**
- Use stores for UI state, not server data
- Keep store focused on feature needs
- Include devtools middleware
- Separate state and actions interfaces
- Add reset functionality

### 5. Types (`types/`)

**Purpose**: Define TypeScript types and interfaces for the feature.

```typescript
// src/features/my-feature/types/index.ts
export interface MyFeatureItem {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  status: 'active' | 'inactive';
}

export interface CreateMyFeatureInput {
  title: string;
  description: string;
}

export interface UpdateMyFeatureInput extends Partial<CreateMyFeatureInput> {
  id: string;
}
```

**Best Practices:**
- Export all types from index.ts
- Use descriptive names
- Leverage TypeScript utility types
- Document complex types
- Keep types close to usage

### 6. Public API (`index.ts`)

**Purpose**: Define what gets exported from the feature.

```typescript
// src/features/my-feature/index.ts

// Components (only export what's needed outside)
export { MyFeatureList } from './components/my-feature-list';

// API hooks
export {
  useMyFeatures,
  useMyFeature,
  useCreateMyFeature,
  useUpdateMyFeature,
  useDeleteMyFeature,
} from './api/queries';

// Custom hooks
export { useMyFeatureSelection } from './hooks';

// Types
export type {
  MyFeatureItem,
  CreateMyFeatureInput,
  UpdateMyFeatureInput,
} from './types';
```

**Best Practices:**
- Only export what's needed outside the feature
- Keep internal implementation private
- Group exports by category
- Add comments for clarity
- Use named exports

## Feature Composition

### Using a Feature in Routes

```typescript
// src/routes/my-features/index.tsx
import { createFileRoute } from '@tanstack/react-router';
import { MainLayout } from '@/components/layout';
import { MyFeatureList } from '@/features/my-feature';

export const Route = createFileRoute('/my-features/')({
  component: MyFeaturesPage,
});

function MyFeaturesPage() {
  return (
    <MainLayout>
      <h1>My Features</h1>
      <MyFeatureList />
    </MainLayout>
  );
}
```

### Cross-Feature Communication

**❌ Don't:**
- Import internal feature files directly
- Create tight coupling between features
- Share state across features via stores

**✅ Do:**
- Use the feature's public API (index.ts)
- Communicate through shared types in `src/types`
- Use URL parameters for navigation state
- Emit events or use callbacks for loose coupling

```typescript
// ❌ Bad
import { MyFeatureCard } from '@/features/my-feature/components/my-feature-card';

// ✅ Good
import { MyFeatureList } from '@/features/my-feature';
```

## Testing Features

### Unit Tests

Test individual pieces in isolation:

```typescript
// src/features/my-feature/hooks/index.test.ts
import { renderHook, act } from '@testing-library/react';
import { useMyFeatureSelection } from './index';

describe('useMyFeatureSelection', () => {
  it('should manage selection state', () => {
    const { result } = renderHook(() => useMyFeatureSelection());
    
    act(() => {
      result.current.setSelectedId('123');
    });
    
    expect(result.current.selectedId).toBe('123');
    expect(result.current.hasSelection).toBe(true);
  });
});
```

### Integration Tests

Test feature workflows:

```typescript
// src/features/my-feature/components/my-feature-list.test.tsx
import { render, screen } from '@testing-library/react';
import { QueryClientProvider } from '@tanstack/react-query';
import { MyFeatureList } from './my-feature-list';

describe('MyFeatureList', () => {
  it('should display features', async () => {
    render(
      <QueryClientProvider client={queryClient}>
        <MyFeatureList />
      </QueryClientProvider>
    );
    
    expect(await screen.findByText('Feature 1')).toBeInTheDocument();
  });
});
```

## Common Patterns

### Loading States

```typescript
function MyFeatureList() {
  const { data, isLoading, isError } = useMyFeatures();
  
  if (isLoading) return <Spinner />;
  if (isError) return <ErrorMessage />;
  
  return <FeatureGrid items={data} />;
}
```

### Optimistic Updates

```typescript
export function useUpdateMyFeature() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: myFeatureApi.update,
    onMutate: async (updatedItem) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ 
        queryKey: queryKeys.myFeature(updatedItem.id) 
      });
      
      // Snapshot previous value
      const previous = queryClient.getQueryData(
        queryKeys.myFeature(updatedItem.id)
      );
      
      // Optimistically update
      queryClient.setQueryData(
        queryKeys.myFeature(updatedItem.id),
        updatedItem
      );
      
      return { previous };
    },
    onError: (err, variables, context) => {
      // Rollback on error
      if (context?.previous) {
        queryClient.setQueryData(
          queryKeys.myFeature(variables.id),
          context.previous
        );
      }
    },
  });
}
```

### Form Handling

```typescript
function MyFeatureForm() {
  const createMutation = useCreateMyFeature();
  
  const handleSubmit = async (data: CreateMyFeatureInput) => {
    try {
      await createMutation.mutateAsync(data);
      toast.success('Feature created!');
    } catch (error) {
      toast.error('Failed to create feature');
    }
  };
  
  return <FormComponent onSubmit={handleSubmit} />;
}
```

## Feature Checklist

When creating a new feature, ensure:

- [ ] Feature directory structure is created
- [ ] Types are defined in `types/index.ts`
- [ ] API layer with query hooks in `api/queries.ts`
- [ ] Components are created and typed
- [ ] Custom hooks extract reusable logic
- [ ] Store is created if needed for UI state
- [ ] Public API is defined in `index.ts`
- [ ] Feature is imported and used in routes
- [ ] Tests are written for critical paths
- [ ] Documentation is updated if needed

## Migration Guide

### Moving Existing Code to Features

1. Identify the feature domain
2. Create feature directory structure
3. Move components to `components/`
4. Extract API calls to `api/`
5. Move hooks to `hooks/`
6. Define types in `types/`
7. Create store if needed
8. Update imports throughout codebase
9. Export public API from `index.ts`

## Additional Resources

- [TanStack Query Docs](https://tanstack.com/query/latest)
- [Zustand Docs](https://docs.pmnd.rs/zustand)
- [bulletproof-react](https://github.com/alan2207/bulletproof-react)
