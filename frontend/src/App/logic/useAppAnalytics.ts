import { useEffect, useRef } from 'react';
import { trackEvent } from '../../logic/tasks/trackEvent';
import type { AppView } from './types';

export const useAppAnalytics = (view: AppView) => {
  const hasTrackedOpen = useRef(false);
  const previousView = useRef<AppView | null>(null);

  useEffect(() => {
    if (hasTrackedOpen.current) return;
    hasTrackedOpen.current = true;
    void trackEvent('app_opened');
  }, []);

  useEffect(() => {
    if (previousView.current === view) return;
    previousView.current = view;
    void trackEvent('page_viewed', { view });
  }, [view]);
};
