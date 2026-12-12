const SESSION_COOKIE = 'tv_suggester_session';
const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax',
  path: '/',
};

export const getSessionToken = (request) => {
  const header = request.headers.cookie;
  if (!header) return null;

  for (const part of header.split(';')) {
    const [name, ...value] = part.trim().split('=');
    if (name === SESSION_COOKIE) return value.join('=') || null;
  }

  return null;
};

export const setSessionCookie = (response, token) => {
  response.cookie(SESSION_COOKIE, token, {
    ...COOKIE_OPTIONS,
    maxAge: SESSION_MAX_AGE_MS,
  });
};

export const clearSessionCookie = (response) => {
  response.clearCookie(SESSION_COOKIE, COOKIE_OPTIONS);
};
