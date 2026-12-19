import { useEffect } from 'react';
import { useFeatureFlags } from '../../store/useFeatureFlags';
import { SHOW_CARD_V2_FLAG } from '../../types/featureFlag';
import type { ShowCardVariant } from '../../types/show';
import { watchFeatureFlags } from './tasks/watchFeatureFlags';

export const useShowCardVariant = (): ShowCardVariant => {
  const flags = useFeatureFlags();

  useEffect(() => watchFeatureFlags(), []);

  return flags[SHOW_CARD_V2_FLAG] ? 'spotlight' : 'classic';
};
