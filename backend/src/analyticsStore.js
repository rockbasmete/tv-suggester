// События аналитики живут в памяти сервера до его перезапуска.
const events = [];

export const saveAnalyticsEvent = (event) => {
  events.push(event);
  return event;
};

export const listAnalyticsEvents = () => [...events];

export const clearAnalytics = () => {
  events.length = 0;
};
