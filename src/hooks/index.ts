/**
 * Shared Hooks
 *
 * Export commonly used hooks that are shared across features.
 * Feature-specific hooks should remain in their feature directories.
 */

export { useClickOutside } from './use-click-outside';
export {
  useIsDesktop,
  useIsMobile,
  useIsTablet,
  useMediaQuery,
} from './use-media-query';
