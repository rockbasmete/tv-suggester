const DEFAULT_FLAGS = { 'show-card-v2': false };
const flags = new Map(Object.entries(DEFAULT_FLAGS));

export const listFeatureFlags = () => Object.fromEntries(flags);

export const saveFeatureFlag = (name, enabled) => {
  flags.set(name, enabled);
  return listFeatureFlags();
};

export const resetFeatureFlags = () => {
  flags.clear();
  Object.entries(DEFAULT_FLAGS).forEach(([name, enabled]) => {
    flags.set(name, enabled);
  });
};
