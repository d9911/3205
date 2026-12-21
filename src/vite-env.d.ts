/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Feature profile: production (default) or development. See shared/config/features.ts. */
  readonly VITE_FEATURE_PROFILE?: string;
}
