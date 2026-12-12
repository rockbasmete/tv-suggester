// Списки пользователей живут в памяти сервера и очищаются при его перезапуске.
const favoritesByEmail = {};

const getUserFavorites = (email) => favoritesByEmail[email] ?? {};

export const listFavorites = (email) => Object.values(getUserFavorites(email));
export const findFavorite = (email, id) => getUserFavorites(email)[id] ?? null;

export const saveFavorite = (email, show) => {
  favoritesByEmail[email] ??= {};
  favoritesByEmail[email][show.id] = show;
  return show;
};

export const removeFavorite = (email, id) => {
  delete getUserFavorites(email)[id];
};

export const clearFavorites = () => {
  Object.keys(favoritesByEmail).forEach((email) => delete favoritesByEmail[email]);
};
