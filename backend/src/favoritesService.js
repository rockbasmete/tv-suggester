import {
  findFavorite,
  listFavorites,
  removeFavorite,
  saveFavorite,
} from './favoritesStore.js';

export const getFavorites = (email) => {
  const shows = listFavorites(email);
  return { shows, count: shows.length };
};

export const toggleFavorite = (email, show) => {
  const existingShow = findFavorite(email, show.id);

  if (existingShow) {
    removeFavorite(email, show.id);
  } else {
    saveFavorite(email, show);
  }

  return {
    ...getFavorites(email),
    isFavorite: !existingShow,
    show: existingShow ?? show,
  };
};
