/** Build profile: set VITE_FEATURE_PROFILE at build time; Vite inlines it, so changing it needs a rebuild. */
export const PROFILES = ['production', 'development'] as const;
export type Profile = (typeof PROFILES)[number];

const raw: string = import.meta.env.VITE_FEATURE_PROFILE ?? 'production';
if (!(PROFILES as readonly string[]).includes(raw)) throw new Error(`VITE_FEATURE_PROFILE must be one of ${PROFILES.join(', ')}, got "${raw}"`);
export const PROFILE = raw as Profile;

/** Every switchable feature and where it is on. Turning one off hides it, the code stays. */
const FEATURES = {
  /** "Copy" button next to a conversion result. */
  copyResult: { production: true, development: true },
  /** Keep the query in the URL (#/?q=…) so a result can be shared and Back works. */
  shareQuery: { production: true, development: true },
} as const satisfies Record<string, Record<Profile, boolean>>;

export type Feature = keyof typeof FEATURES;
export const featureEnabled = (name: Feature) => FEATURES[name][PROFILE];
