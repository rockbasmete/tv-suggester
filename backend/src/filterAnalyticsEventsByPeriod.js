export const filterAnalyticsEventsByPeriod = (events, period = {}) => events.filter((event) => {
  if (period.from && event.occurredAt < period.from) return false;
  if (period.to && event.occurredAt > period.to) return false;
  return true;
});
