import { useEffect, useRef } from 'react';

/**
 * Hook to detect clicks outside of a referenced element
 *
 * @param callback - Function to call when clicking outside
 * @returns ref to attach to the element
 */
export function useClickOutside<T extends HTMLElement = HTMLElement>(callback: () => void) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        callback();
      }
    };

    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [callback]);

  return ref;
}
