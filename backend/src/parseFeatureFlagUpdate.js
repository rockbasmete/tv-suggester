const FLAG_NAME_PATTERN = /^[a-z][a-z0-9-]{1,63}$/;

export const parseFeatureFlagUpdate = (query) => {
  const name = typeof query.name === 'string' ? query.name : '';
  const enabled = query.enabled;

  if (!FLAG_NAME_PATTERN.test(name) || (enabled !== 'true' && enabled !== 'false')) {
    const error = new Error(
      'Укажите name (2–64 символа: a-z, 0-9, дефис) и enabled=true или enabled=false.',
    );
    error.status = 400;
    throw error;
  }

  return { name, enabled: enabled === 'true' };
};
