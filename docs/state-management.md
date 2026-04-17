# State Management Patterns

This guide covers state management patterns and best practices in this boilerplate.

## State Categories

We use different tools for different types of state:

### 1. Server State (TanStack Query)

**What is it?**
Data that lives on the server and is synchronized with the client.

**Examples:**
- User data from API
- Product listings
- Comments
- Any data fetched from backend

**Tool:** TanStack Query

**Why?**
- Automatic caching
- Background updates
- Request deduplication
- Optimistic updates
- Built-in loading/error states

### 2. Client State (Zustand)

**What is it?**
Data that only exists on the client and doesn't need server synchronization.

**Examples:**
- UI state (modal open/closed)
- Form draft data
- Theme preference
- Filter selections
- Selected items

**Tool:** Zustand

**Why?**
- Simple API
- No boilerplate
- TypeScript support
- DevTools integration

### 3. URL State (TanStack Router)

**What is it?**
State synchronized with the URL.

**Examples:**
- Current page
- Search query
- Filters
- Sort order
- Tab selection

**Tool:** TanStack Router search params

**Why?**
- Shareable URLs
- Browser back/forward support
- Bookmarkable state

## TanStack Query Patterns

### Basic Query

```typescript
// src/features/products/api/queries.ts
import { useQuery } from '@tanstack/react-query';
import { apiClient, queryKeys } from '@/lib/api-client';

export function useProducts() {
  return useQuery({
    queryKey: queryKeys.products(),
    queryFn: () => apiClient.get('/products'),
  });
}
```

### Query with Parameters

```typescript
export function useProduct(id: string) {
  return useQuery({
    queryKey: queryKeys.product(id),
    queryFn: () => apiClient.get(`/products/${id}`),
    enabled: !!id, // Only run if id exists
  });
}
```

### Mutations

```typescript
export function useCreateProduct() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreateProductInput) => 
      apiClient.post('/products', data),
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ 
        queryKey: queryKeys.products() 
      });
    },
  });
}
```

### Optimistic Updates

```typescript
export function useUpdateProduct() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: UpdateProductInput) =>
      apiClient.patch(`/products/${data.id}`, data),
    
    // Before mutation runs
    onMutate: async (updatedProduct) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ 
        queryKey: queryKeys.product(updatedProduct.id) 
      });
      
      // Snapshot the previous value
      const previousProduct = queryClient.getQueryData(
        queryKeys.product(updatedProduct.id)
      );
      
      // Optimistically update to the new value
      queryClient.setQueryData(
        queryKeys.product(updatedProduct.id),
        updatedProduct
      );
      
      // Return context with snapshot
      return { previousProduct };
    },
    
    // If mutation fails
    onError: (err, updatedProduct, context) => {
      // Roll back to the previous value
      queryClient.setQueryData(
        queryKeys.product(updatedProduct.id),
        context?.previousProduct
      );
    },
    
    // Always refetch after error or success
    onSettled: (data, error, variables) => {
      queryClient.invalidateQueries({ 
        queryKey: queryKeys.product(variables.id) 
      });
    },
  });
}
```

### Dependent Queries

```typescript
export function useProductReviews(productId: string) {
  return useQuery({
    queryKey: queryKeys.productReviews(productId),
    queryFn: () => apiClient.get(`/products/${productId}/reviews`),
    enabled: !!productId, // Wait for productId
  });
}

// In component
function ProductDetails({ id }: { id: string }) {
  const { data: product } = useProduct(id);
  const { data: reviews } = useProductReviews(id); // Runs after product loads
  
  // ...
}
```

### Pagination

```typescript
export function useProducts(page: number = 1) {
  return useQuery({
    queryKey: queryKeys.products(page),
    queryFn: () => apiClient.get(`/products?page=${page}`),
    keepPreviousData: true, // Keep previous page while loading
  });
}
```

### Infinite Queries

```typescript
export function useInfiniteProducts() {
  return useInfiniteQuery({
    queryKey: queryKeys.products(),
    queryFn: ({ pageParam = 1 }) => 
      apiClient.get(`/products?page=${pageParam}`),
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });
}
```

## Zustand Patterns

### Basic Store

```typescript
// src/stores/ui-store.ts
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface UIState {
  sidebarOpen: boolean;
  theme: 'light' | 'dark';
}

interface UIActions {
  toggleSidebar: () => void;
  setTheme: (theme: UIState['theme']) => void;
}

export const useUIStore = create<UIState & UIActions>()(
  devtools(
    (set) => ({
      sidebarOpen: false,
      theme: 'light',
      
      toggleSidebar: () => 
        set((state) => ({ 
          sidebarOpen: !state.sidebarOpen 
        })),
      
      setTheme: (theme) => 
        set({ theme }),
    }),
    { name: 'UI Store' }
  )
);
```

### Using the Store

```typescript
// Select specific values (recommended)
function Sidebar() {
  const isOpen = useUIStore((state) => state.sidebarOpen);
  const toggle = useUIStore((state) => state.toggleSidebar);
  
  return (
    <aside className={isOpen ? 'open' : 'closed'}>
      <button onClick={toggle}>Toggle</button>
    </aside>
  );
}

// Select multiple values
function ThemeToggle() {
  const { theme, setTheme } = useUIStore((state) => ({
    theme: state.theme,
    setTheme: state.setTheme,
  }));
  
  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      {theme}
    </button>
  );
}
```

### Persistent Store

```typescript
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export const usePreferencesStore = create<PreferencesState & PreferencesActions>()(
  devtools(
    persist(
      (set) => ({
        language: 'en',
        notifications: true,
        
        setLanguage: (language) => set({ language }),
        toggleNotifications: () => 
          set((state) => ({ 
            notifications: !state.notifications 
          })),
      }),
      { name: 'user-preferences' } // LocalStorage key
    ),
    { name: 'Preferences Store' }
  )
);
```

### Computed Values

```typescript
interface CartState {
  items: CartItem[];
}

interface CartActions {
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
}

interface CartComputed {
  total: number;
  itemCount: number;
}

export const useCartStore = create<CartState & CartActions & CartComputed>()(
  devtools(
    (set, get) => ({
      items: [],
      
      // Computed values as getters
      get total() {
        return get().items.reduce((sum, item) => sum + item.price, 0);
      },
      
      get itemCount() {
        return get().items.length;
      },
      
      addItem: (item) => 
        set((state) => ({ 
          items: [...state.items, item] 
        })),
      
      removeItem: (id) => 
        set((state) => ({ 
          items: state.items.filter(item => item.id !== id) 
        })),
    }),
    { name: 'Cart Store' }
  )
);
```

### Async Actions

```typescript
interface DataState {
  data: any[];
  loading: boolean;
  error: string | null;
}

interface DataActions {
  fetchData: () => Promise<void>;
}

export const useDataStore = create<DataState & DataActions>()(
  devtools(
    (set) => ({
      data: [],
      loading: false,
      error: null,
      
      fetchData: async () => {
        set({ loading: true, error: null });
        
        try {
          const data = await apiClient.get('/data');
          set({ data, loading: false });
        } catch (error) {
          set({ 
            error: error.message, 
            loading: false 
          });
        }
      },
    }),
    { name: 'Data Store' }
  )
);
```

**Note:** For most async data, prefer TanStack Query over Zustand!

## URL State Patterns

### Search Params

```typescript
// src/routes/products/index.tsx
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/products/')({
  validateSearch: (search: Record<string, unknown>) => ({
    page: Number(search.page) || 1,
    query: String(search.query || ''),
    category: String(search.category || 'all'),
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { page, query, category } = Route.useSearch();
  const navigate = Route.useNavigate();
  
  const updateSearch = (updates: Partial<typeof search>) => {
    navigate({
      search: (prev) => ({ ...prev, ...updates }),
    });
  };
  
  return (
    <div>
      <input 
        value={query}
        onChange={(e) => updateSearch({ query: e.target.value })}
      />
      {/* ... */}
    </div>
  );
}
```

## When to Use What?

### Use TanStack Query for:
- ✅ Data from APIs
- ✅ Cached data
- ✅ Data that needs to sync with server
- ✅ Loading and error states
- ✅ Background refetching

### Use Zustand for:
- ✅ UI state (modals, dropdowns)
- ✅ Client-only preferences
- ✅ Form draft data
- ✅ Global app state
- ✅ State that doesn't need server sync

### Use URL State for:
- ✅ Filters and search
- ✅ Pagination
- ✅ Current tab/view
- ✅ Sort order
- ✅ Shareable state

### Use React State for:
- ✅ Component-local state
- ✅ Form inputs
- ✅ Toggle states
- ✅ Temporary UI state
- ✅ State not shared with other components

## Anti-Patterns

### ❌ Don't: Put server data in Zustand

```typescript
// Bad
const useProductsStore = create((set) => ({
  products: [],
  fetchProducts: async () => {
    const data = await fetch('/api/products');
    set({ products: data });
  },
}));
```

Use TanStack Query instead!

### ❌ Don't: Duplicate state

```typescript
// Bad - duplicating query data in local state
function ProductList() {
  const { data } = useProducts();
  const [products, setProducts] = useState(data);
  
  // Now you have two sources of truth!
}
```

### ❌ Don't: Over-globalize state

```typescript
// Bad - this should be component state
const useDropdownStore = create((set) => ({
  dropdownOpen: false,
  toggleDropdown: () => set((state) => ({ 
    dropdownOpen: !state.dropdownOpen 
  })),
}));
```

### ❌ Don't: Forget to handle loading/error states

```typescript
// Bad
function ProductList() {
  const { data } = useProducts();
  return <div>{data.map(...)}</div>; // What if data is undefined?
}

// Good
function ProductList() {
  const { data, isLoading, isError, error } = useProducts();
  
  if (isLoading) return <Spinner />;
  if (isError) return <Error message={error.message} />;
  
  return <div>{data.map(...)}</div>;
}
```

## Best Practices

1. **Keep state as local as possible**
   - Use React state for component-local state
   - Only elevate to global when needed

2. **Use the right tool for the job**
   - Server data → TanStack Query
   - Client state → Zustand
   - Shareable state → URL params

3. **Avoid prop drilling**
   - Use composition over props
   - Use context or stores for deeply nested state

4. **Type everything**
   - Define interfaces for state
   - Type action parameters
   - Use TypeScript for safety

5. **Keep stores focused**
   - One store per domain/feature
   - Don't create mega-stores
   - Split large stores into smaller ones

6. **Test state logic**
   - Test store actions
   - Test query hooks
   - Test state transitions

## Performance Tips

### Optimize Renders

```typescript
// Select only what you need
const name = useUserStore((state) => state.name); // ✅ Rerenders only on name change

// Avoid selecting entire store
const user = useUserStore(); // ❌ Rerenders on any change
```

### Use Shallow Comparison

```typescript
import { shallow } from 'zustand/shallow';

// Multiple values
const { name, email } = useUserStore(
  (state) => ({ name: state.name, email: state.email }),
  shallow
);
```

### Memoize Selectors

```typescript
const selectFilteredItems = (state: State) => 
  state.items.filter(item => item.active);

function Component() {
  const items = useStore(selectFilteredItems);
  // ...
}
```

## Debugging

### TanStack Query DevTools

Already configured in `src/routes/__root.tsx`:

```typescript
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

// In component
<ReactQueryDevtools initialIsOpen={false} />
```

### Zustand DevTools

Already configured in stores with `devtools` middleware. Use Redux DevTools extension in browser.

## Resources

- [TanStack Query Docs](https://tanstack.com/query/latest/docs/react/overview)
- [Zustand Docs](https://docs.pmnd.rs/zustand/getting-started/introduction)
- [TanStack Router Docs](https://tanstack.com/router/latest)
