import type { FeatureFlags } from '../types/featureFlag';

let flags: FeatureFlags = { 'show-card-v2': false };
const listeners = new Set<() => void>();

export const getFeatureFlags = (): FeatureFlags => flags;

export const setFeatureFlags = (nextFlags: FeatureFlags) => {
  flags = { ...nextFlags };
  listeners.forEach((listener) => listener());
};

export const subscribeFeatureFlags = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
