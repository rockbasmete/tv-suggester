// Пользователи живут в памяти сервера и очищаются при его перезапуске.
const users = {};

export const findUser = (email) => users[email] ?? null;

export const saveUser = (email) => {
  users[email] = { email };
  return users[email];
};

export const clearUsers = () => {
  Object.keys(users).forEach((email) => delete users[email]);
};
