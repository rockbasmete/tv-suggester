import type { AnalyticsComparisonItem } from '../../../../types/analytics';
import { getAnalyticsChartLabel } from '../../logic/utils/getAnalyticsChartLabel';

interface AnalyticsComparisonProps {
  items: AnalyticsComparisonItem[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}

export const usePresenter = ({ items, ...props }: AnalyticsComparisonProps) => ({
  ...props,
  items: items.map((item) => ({ ...item, label: getAnalyticsChartLabel(item.key) })),
  hasData: items.length > 0,
  chartHeight: Math.max(280, items.length * 58 + 64),
});
