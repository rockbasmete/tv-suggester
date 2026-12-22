const EVENT_TYPE_PATTERN = /^[a-z][a-z0-9_]{2,79}$/;

export const parseAnalyticsEvent = (body) => {
  if (!body || typeof body.type !== 'string' || !EVENT_TYPE_PATTERN.test(body.type)) {
    return null;
  }

  const properties = body.properties ?? {};
  if (typeof properties !== 'object' || Array.isArray(properties) || properties === null) {
    return null;
  }

  return { type: body.type, properties };
};
