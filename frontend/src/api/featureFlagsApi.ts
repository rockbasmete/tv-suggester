import { httpClient } from './httpClient';
import type { FeatureFlagsResult } from '../types/featureFlag';

const FEATURE_FLAGS_URL = '/api/feature-flags';
export const FEATURE_FLAGS_EVENTS_URL = `${FEATURE_FLAGS_URL}/events`;

export const featureFlagsApi = {
  list: (signal?: AbortSignal) =>
    httpClient.get<FeatureFlagsResult>(FEATURE_FLAGS_URL, signal),
};
