import { FEATURE_FLAGS_EVENTS_URL } from '../../../api/featureFlagsApi';
import { subscribeToJsonEvent } from '../../../libs';
import { setFeatureFlags } from '../../../store/featureFlags';
import type { FeatureFlagsResult } from '../../../types/featureFlag';

export const watchFeatureFlags = (): (() => void) =>
  subscribeToJsonEvent<FeatureFlagsResult>({
    url: FEATURE_FLAGS_EVENTS_URL,
    eventName: 'feature-flags',
    onData: ({ flags }) => setFeatureFlags(flags),
  });
