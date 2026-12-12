const nullableString = (value) => typeof value === 'string' ? value : null;
const nullableNumber = (value) => typeof value === 'number' && Number.isFinite(value)
  ? value
  : null;

// Backend принимает только известные поля и не сохраняет лишние данные клиента.
export const normalizeFavoriteShow = (value) => {
  if (!value || typeof value !== 'object') return null;
  if (!Number.isInteger(value.id) || value.id < 1) return null;
  if (typeof value.name !== 'string' || !value.name.trim()) return null;
  if (!Array.isArray(value.genres) || !value.genres.every((genre) => typeof genre === 'string')) {
    return null;
  }

  return {
    id: value.id,
    name: value.name.trim(),
    genres: [...value.genres],
    imageUrl: nullableString(value.imageUrl),
    rating: nullableNumber(value.rating),
    summary: nullableString(value.summary),
    premiered: nullableString(value.premiered),
    language: nullableString(value.language),
    url: typeof value.url === 'string' ? value.url : '',
  };
};
