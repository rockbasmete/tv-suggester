export const getAnalyticsEventKey = (event) => {
  if (event.type === 'page_viewed' && typeof event.properties.view === 'string') {
    return `page_viewed.${event.properties.view}`;
  }
  return event.type;
};
