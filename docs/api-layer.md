# API Layer Guide

This guide covers how to work with the API layer in this boilerplate, including the HTTP client, TanStack Query integration, and best practices.

## Architecture Overview

The API layer consists of:

1. **HTTP Client** (`src/lib/api-client.ts`) - Centralized fetch wrapper
2. **Query Keys Factory** - Organized cache key management
3. **Query Hooks** - TanStack Query hooks per feature
4. **Error Handling** - Consistent error handling across the app

## HTTP Client

### Basic Usage

```typescript
import { apiClient } from '@/lib/api-client';

// GET request
const data = await apiClient.get('/users');

// POST request
const newUser = await apiClient.post('/users', { name: 'John' });

// PUT request
const updated = await apiClient.put('/users/1', { name: 'Jane' });

// PATCH request
const patched = await apiClient.patch('/users/1', { name: 'Jane' });

// DELETE request
await apiClient.delete('/users/1');
```

### Configuration

The client is configured in `src/lib/api-client.ts`:

```typescript
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';
const API_TIMEOUT = Number(import.meta.env.VITE_API_TIMEOUT) || 30000;
```

Set these in your `.env` file:

```bash
VITE_API_URL=http://localhost:3000/api
VITE_API_TIMEOUT=30000
```

### Features

- ✅ Automatic JSON serialization
- ✅ Request timeout handling
- ✅ Error handling with proper types
- ✅ TypeScript generics for type safety
- ✅ Configurable base URL

## Query Keys Factory

Organized cache key management:

```typescript
// src/lib/api-client.ts
export const queryKeys = {
  all: ['api'] as const,
  
  users: () => [...queryKeys.all, 'users'] as const,
  user: (id: string) => [...queryKeys.users(), id] as const,
  userPosts: (userId: string) => [...queryKeys.user(userId), 'posts'] as const,
  
  products: () => [...queryKeys.all, 'products'] as const,
  product: (id: string) => [...queryKeys.products(), id] as const,
};
```

### Benefits

- Type-safe query keys
- Hierarchical invalidation
- Easy to maintain
- Consistent naming

### Usage

```typescript
// Invalidate all user data
queryClient.invalidateQueries({ queryKey: queryKeys.users() });

// Invalidate specific user
queryClient.invalidateQueries({ queryKey: queryKeys.user('123') });

// Invalidate all API data
queryClient.invalidateQueries({ queryKey: queryKeys.all });
```

## Creating API Hooks

### Feature API Structure

```typescript
// src/features/users/api/queries.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient, queryKeys } from '@/lib/api-client';
import type { User, CreateUserInput, UpdateUserInput } from '../types';

// API functions (private to this file)
const usersApi = {
  getAll: async (): Promise<User[]> => {
    return apiClient.get('/users');
  },
  
  getById: async (id: string): Promise<User> => {
    return apiClient.get(`/users/${id}`);
  },
  
  create: async (data: CreateUserInput): Promise<User> => {
    return apiClient.post('/users', data);
  },
  
  update: async ({ id, ...data }: UpdateUserInput): Promise<User> => {
    return apiClient.patch(`/users/${id}`, data);
  },
  
  delete: async (id: string): Promise<void> => {
    return apiClient.delete(`/users/${id}`);
  },
};

// Query hooks (exported)
export function useUsers() {
  return useQuery({
    queryKey: queryKeys.users(),
    queryFn: usersApi.getAll,
  });
}

export function useUser(id: string, enabled = true) {
  return useQuery({
    queryKey: queryKeys.user(id),
    queryFn: () => usersApi.getById(id),
    enabled: enabled && !!id,
  });
}

// Mutation hooks (exported)
export function useCreateUser() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: usersApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users() });
    },
  });
}

export function useUpdateUser() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: usersApi.update,
    onSuccess: (data) => {
      queryClient.setQueryData(queryKeys.user(data.id), data);
      queryClient.invalidateQueries({ queryKey: queryKeys.users() });
    },
  });
}

export function useDeleteUser() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: usersApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users() });
    },
  });
}
```

### Best Practices

1. **Separate API functions from hooks**
   - Keep API calls private
   - Export only hooks

2. **Use TypeScript generics**
   ```typescript
   const data = await apiClient.get<User[]>('/users');
   ```

3. **Handle errors in hooks**
   ```typescript
   export function useUsers() {
     return useQuery({
       queryKey: queryKeys.users(),
       queryFn: usersApi.getAll,
       retry: 1,
       onError: (error) => {
         console.error('Failed to fetch users:', error);
       },
     });
   }
   ```

4. **Add query options**
   ```typescript
   export function useUsers(options?: UseQueryOptions<User[]>) {
     return useQuery({
       queryKey: queryKeys.users(),
       queryFn: usersApi.getAll,
       ...options,
     });
   }
   ```

## Error Handling

### API Error Type

```typescript
// src/lib/api-client.ts
export interface ApiError {
  message: string;
  status: number;
  errors?: Record<string, string[]>;
}
```

### Handling Errors in Components

```typescript
function UserList() {
  const { data, isError, error } = useUsers();
  
  if (isError) {
    const apiError = error as ApiError;
    
    return (
      <div className="error">
        <h2>Error: {apiError.message}</h2>
        {apiError.errors && (
          <ul>
            {Object.entries(apiError.errors).map(([field, messages]) => (
              <li key={field}>
                {field}: {messages.join(', ')}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
  
  // ...
}
```

### Global Error Handling

```typescript
// In QueryClient configuration
export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        onError: (error) => {
          // Global error handling
          console.error('Query error:', error);
          // Show toast notification, etc.
        },
      },
      mutations: {
        onError: (error) => {
          // Global mutation error handling
          console.error('Mutation error:', error);
        },
      },
    },
  });
}
```

## Advanced Patterns

### Pagination

```typescript
export function useUsers(page: number = 1, pageSize: number = 20) {
  return useQuery({
    queryKey: [...queryKeys.users(), page, pageSize],
    queryFn: () => apiClient.get(`/users?page=${page}&pageSize=${pageSize}`),
    keepPreviousData: true,
  });
}
```

### Infinite Scroll

```typescript
export function useInfiniteUsers() {
  return useInfiniteQuery({
    queryKey: queryKeys.users(),
    queryFn: ({ pageParam = 1 }) => 
      apiClient.get(`/users?page=${pageParam}`),
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });
}

// Usage
function UserList() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteUsers();
  
  return (
    <div>
      {data?.pages.map((page) =>
        page.items.map((user) => <UserCard key={user.id} user={user} />)
      )}
      
      {hasNextPage && (
        <button onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
          {isFetchingNextPage ? 'Loading...' : 'Load More'}
        </button>
      )}
    </div>
  );
}
```

### Dependent Queries

```typescript
export function useUserWithPosts(userId: string) {
  const userQuery = useUser(userId);
  const postsQuery = useUserPosts(userId, userQuery.isSuccess);
  
  return {
    user: userQuery.data,
    posts: postsQuery.data,
    isLoading: userQuery.isLoading || postsQuery.isLoading,
    isError: userQuery.isError || postsQuery.isError,
  };
}
```

### Prefetching

```typescript
export function usePrefetchUser() {
  const queryClient = useQueryClient();
  
  return (id: string) => {
    queryClient.prefetchQuery({
      queryKey: queryKeys.user(id),
      queryFn: () => usersApi.getById(id),
    });
  };
}

// Usage
function UserCard({ user }: { user: User }) {
  const prefetch = usePrefetchUser();
  
  return (
    <div onMouseEnter={() => prefetch(user.id)}>
      {user.name}
    </div>
  );
}
```

### Optimistic Updates

```typescript
export function useUpdateUser() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: usersApi.update,
    
    onMutate: async (updatedUser) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ 
        queryKey: queryKeys.user(updatedUser.id) 
      });
      
      // Snapshot previous value
      const previousUser = queryClient.getQueryData(
        queryKeys.user(updatedUser.id)
      );
      
      // Optimistically update
      queryClient.setQueryData(
        queryKeys.user(updatedUser.id),
        updatedUser
      );
      
      // Return context for rollback
      return { previousUser };
    },
    
    onError: (err, updatedUser, context) => {
      // Rollback on error
      if (context?.previousUser) {
        queryClient.setQueryData(
          queryKeys.user(updatedUser.id),
          context.previousUser
        );
      }
    },
    
    onSettled: (data, error, variables) => {
      // Always refetch after mutation
      queryClient.invalidateQueries({ 
        queryKey: queryKeys.user(variables.id) 
      });
    },
  });
}
```

### Parallel Queries

```typescript
function Dashboard() {
  const users = useUsers();
  const products = useProducts();
  const orders = useOrders();
  
  if (users.isLoading || products.isLoading || orders.isLoading) {
    return <Spinner />;
  }
  
  return (
    <div>
      <UserStats data={users.data} />
      <ProductStats data={products.data} />
      <OrderStats data={orders.data} />
    </div>
  );
}
```

### Background Refetching

```typescript
export function useUsers() {
  return useQuery({
    queryKey: queryKeys.users(),
    queryFn: usersApi.getAll,
    refetchInterval: 30000, // Refetch every 30 seconds
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
}
```

## TanStack Start Server Functions

### Creating API Routes

```typescript
// src/routes/api/users.ts
import { json } from '@tanstack/react-start';
import { createServerFn } from '@tanstack/react-start/server';

export const getUsers = createServerFn('GET', async () => {
  // Fetch from database or external API
  const users = await db.users.findMany();
  return json(users);
});

export const createUser = createServerFn('POST', async (data: CreateUserInput) => {
  const user = await db.users.create({ data });
  return json(user);
});
```

### Using Server Functions

```typescript
// src/features/users/api/queries.ts
import { getUsers, createUser } from '@/routes/api/users';

const usersApi = {
  getAll: async (): Promise<User[]> => {
    return getUsers();
  },
  
  create: async (data: CreateUserInput): Promise<User> => {
    return createUser(data);
  },
};
```

## Testing API Layer

### Mocking API Calls

```typescript
// src/features/users/api/queries.test.ts
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useUsers } from './queries';
import { apiClient } from '@/lib/api-client';

jest.mock('@/lib/api-client');

describe('useUsers', () => {
  it('should fetch users', async () => {
    const mockUsers = [{ id: '1', name: 'John' }];
    (apiClient.get as jest.Mock).mockResolvedValue(mockUsers);
    
    const queryClient = new QueryClient();
    const wrapper = ({ children }) => (
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    );
    
    const { result } = renderHook(() => useUsers(), { wrapper });
    
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(mockUsers);
  });
});
```

## Performance Tips

1. **Use query key hierarchy**
   ```typescript
   // Invalidate all user-related queries
   queryClient.invalidateQueries({ queryKey: queryKeys.users() });
   ```

2. **Set appropriate stale times**
   ```typescript
   useQuery({
     queryKey: queryKeys.users(),
     queryFn: usersApi.getAll,
     staleTime: 5 * 60 * 1000, // 5 minutes
   });
   ```

3. **Use select to transform data**
   ```typescript
   useQuery({
     queryKey: queryKeys.users(),
     queryFn: usersApi.getAll,
     select: (data) => data.filter(user => user.active),
   });
   ```

4. **Prefetch on hover**
   ```typescript
   <Link 
     to="/user/$id" 
     params={{ id: user.id }}
     onMouseEnter={() => prefetchUser(user.id)}
   >
     {user.name}
   </Link>
   ```

## Common Patterns

### Loading States

```typescript
const { data, isLoading, isError } = useUsers();

if (isLoading) return <Spinner />;
if (isError) return <ErrorMessage />;
return <UserList users={data} />;
```

### Retry Logic

```typescript
useQuery({
  queryKey: queryKeys.users(),
  queryFn: usersApi.getAll,
  retry: 3,
  retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
});
```

### Request Deduplication

TanStack Query automatically deduplicates identical requests:

```typescript
// Both will result in only one network request
function ComponentA() {
  const users = useUsers();
  // ...
}

function ComponentB() {
  const users = useUsers();
  // ...
}
```

## Resources

- [TanStack Query Docs](https://tanstack.com/query/latest)
- [TanStack Start Docs](https://tanstack.com/start/latest)
- [API Design Best Practices](https://restfulapi.net/)
