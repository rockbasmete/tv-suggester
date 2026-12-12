// Преобразуем ответ TVmaze в удобный и стабильный формат для frontend.
export const mapShow = ({ show }) => ({
  id: show.id,
  name: show.name,
  genres: show.genres ?? [],
  imageUrl: show.image?.medium ?? null,
  rating: show.rating?.average ?? null,
  summary: show.summary ?? null,
  premiered: show.premiered ?? null,
  language: show.language ?? null,
  url: show.url ?? '',
});
