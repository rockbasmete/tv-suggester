import { getAnalyticsEventKey } from './getAnalyticsEventKey.js';

export const summarizeAnalyticsEvents = (events) => {
  const counts = new Map();

  events.forEach((event) => {
    const key = getAnalyticsEventKey(event);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  });

  return [...counts.entries()]
    .map(([key, count]) => ({ key, count }))
    .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key));
};

export const compareAnalyticsEvents = (events) => {
  const groups = new Map();

  events.forEach((event) => {
    const key = getAnalyticsEventKey(event);
    const item = groups.get(key) ?? { key, anonymousCount: 0, authenticatedCount: 0 };
    const field = event.isAnonymous ? 'anonymousCount' : 'authenticatedCount';
    item[field] += 1;
    groups.set(key, item);
  });

  return [...groups.values()].sort((a, b) =>
    (b.anonymousCount + b.authenticatedCount)
      - (a.anonymousCount + a.authenticatedCount)
    || a.key.localeCompare(b.key));
};
