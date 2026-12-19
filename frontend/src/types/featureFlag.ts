export type FeatureFlags = Record<string, boolean>;

export interface FeatureFlagsResult {
  flags: FeatureFlags;
}

export const SHOW_CARD_V2_FLAG = 'show-card-v2';
