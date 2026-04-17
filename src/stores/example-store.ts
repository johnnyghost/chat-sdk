import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

// Example store interface
interface ExampleState {
  count: number;
  items: string[];
}

interface ExampleActions {
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  addItem: (item: string) => void;
  removeItem: (index: number) => void;
}

type ExampleStore = ExampleState & ExampleActions;

// Initial state
const initialState: ExampleState = {
  count: 0,
  items: [],
};

/**
 * Example Zustand Store
 *
 * This is a template for creating stores following best practices:
 * - Separate state and actions interfaces
 * - Include devtools middleware for debugging
 * - Optional persist middleware for localStorage sync
 * - Clear action naming conventions
 *
 * Usage:
 * ```tsx
 * import { useExampleStore } from '@/stores/example-store';
 *
 * function Component() {
 *   const count = useExampleStore((state) => state.count);
 *   const increment = useExampleStore((state) => state.increment);
 *
 *   return <button onClick={increment}>{count}</button>;
 * }
 * ```
 */
export const useExampleStore = create<ExampleStore>()(
  devtools(
    // Uncomment to enable persistence
    // persist(
    (set) => ({
      ...initialState,

      // Actions
      increment: () => set((state) => ({ count: state.count + 1 }), false, 'increment'),

      decrement: () => set((state) => ({ count: state.count - 1 }), false, 'decrement'),

      reset: () => set(initialState, false, 'reset'),

      addItem: (item: string) =>
        set((state) => ({ items: [...state.items, item] }), false, 'addItem'),

      removeItem: (index: number) =>
        set(
          (state) => ({
            items: state.items.filter((_, i) => i !== index),
          }),
          false,
          'removeItem',
        ),
    }),
    //   { name: 'example-store' }
    // ),
    { name: 'Example Store' },
  ),
);
