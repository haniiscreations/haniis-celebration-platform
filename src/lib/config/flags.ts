/**
 * Global Feature Flags for Haniis Platform
 */
export const FEATURE_FLAGS = {
  /**
   * Haniis Foundation public portal visibility.
   * Default: false (temporarily removed from public experience per business directive).
   * Set NEXT_PUBLIC_ENABLE_FOUNDATION=true to reactivate all public links and routes.
   */
  ENABLE_FOUNDATION: process.env.NEXT_PUBLIC_ENABLE_FOUNDATION === 'true',
};
