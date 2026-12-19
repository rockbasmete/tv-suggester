import { publishFeatureFlags, subscribeFeatureFlags } from './featureFlagEvents.js';
import { listFeatureFlags, saveFeatureFlag } from './featureFlagsStore.js';

const createResult = (flags) => ({ flags });

export const getFeatureFlags = () => createResult(listFeatureFlags());

export const setFeatureFlag = (name, enabled) => {
  const result = createResult(saveFeatureFlag(name, enabled));
  publishFeatureFlags(result);
  return result;
};

export const watchFeatureFlags = (listener) => subscribeFeatureFlags(listener);
