const listeners = new Set();

export const publishFeatureFlags = (payload) => {
  listeners.forEach((listener) => listener(payload));
};

export const subscribeFeatureFlags = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
