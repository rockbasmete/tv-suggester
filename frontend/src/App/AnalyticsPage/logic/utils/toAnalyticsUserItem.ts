import type { AnalyticsUser } from '../../../../types/analytics';
import { formatAnalyticsDate } from './formatAnalyticsDate';

export interface AnalyticsUserItem extends AnalyticsUser {
  label: string;
  activityLabel: string;
}

export const toAnalyticsUserItem = (user: AnalyticsUser): AnalyticsUserItem => ({
  ...user,
  label: user.isAnonymous ? 'Все действия без авторизации' : user.email ?? user.id,
  activityLabel: `Последнее действие: ${formatAnalyticsDate(user.lastActivityAt)}`,
});
