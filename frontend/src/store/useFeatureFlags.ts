import { useSyncExternalStore } from 'react';
import { getFeatureFlags, subscribeFeatureFlags } from './featureFlags';

const SERVER_FLAGS = { 'show-card-v2': false };

export const useFeatureFlags = () => useSyncExternalStore(
  subscribeFeatureFlags,
  getFeatureFlags,
  () => SERVER_FLAGS,
);
