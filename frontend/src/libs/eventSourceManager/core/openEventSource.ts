export const openEventSource = (url: string): EventSource =>
  new EventSource(url, { withCredentials: true });
