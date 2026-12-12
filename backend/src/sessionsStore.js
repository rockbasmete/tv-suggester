// Сессии живут в памяти сервера и очищаются при его перезапуске.
const sessions = {};

export const saveSession = (token, email) => {
  sessions[token] = { email };
};

export const findSession = (token) => sessions[token] ?? null;

export const removeSession = (token) => {
  delete sessions[token];
};

export const clearSessions = () => {
  Object.keys(sessions).forEach((token) => delete sessions[token]);
};
