const ANONYMOUS_COOKIE = 'tv_suggester_anonymous';
const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax',
  path: '/',
  maxAge: 365 * 24 * 60 * 60 * 1000,
};

export const getAnonymousId = (request) => {
  const header = request.headers.cookie;
  if (!header) return null;

  for (const part of header.split(';')) {
    const [name, ...value] = part.trim().split('=');
    if (name === ANONYMOUS_COOKIE) return value.join('=') || null;
  }

  return null;
};

export const setAnonymousCookie = (response, id) => {
  response.cookie(ANONYMOUS_COOKIE, id, COOKIE_OPTIONS);
};
