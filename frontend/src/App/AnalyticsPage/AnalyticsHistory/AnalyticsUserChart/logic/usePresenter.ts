import type { AnalyticsSummaryItem } from '../../../../../types/analytics';
import { getAnalyticsChartLabel } from '../../../logic/utils/getAnalyticsChartLabel';

interface AnalyticsUserChartProps {
  items: AnalyticsSummaryItem[];
}

export const usePresenter = ({ items }: AnalyticsUserChartProps) => ({
  items: items.map((item) => ({ ...item, label: getAnalyticsChartLabel(item.key) })),
  hasData: items.length > 0,
  chartWidth: Math.max(520, items.length * 82),
});
