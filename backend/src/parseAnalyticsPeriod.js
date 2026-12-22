const parseDate = (value) => {
  if (value === undefined) return undefined;
  if (typeof value !== 'string' || !value.trim()) return null;

  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) ? new Date(timestamp).toISOString() : null;
};

export const parseAnalyticsPeriod = (query) => {
  const from = parseDate(query.from);
  const to = parseDate(query.to);

  if (from === null || to === null || (from && to && from > to)) return null;
  return { from, to };
};
