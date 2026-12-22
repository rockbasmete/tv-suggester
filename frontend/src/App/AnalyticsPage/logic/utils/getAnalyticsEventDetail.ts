import type { AnalyticsEvent } from '../../../../types/analytics';

const text = (value: unknown) => typeof value === 'string' && value ? value : null;
const number = (value: unknown) => typeof value === 'number' ? value : null;

export const getAnalyticsEventDetail = ({ type, properties }: AnalyticsEvent): string | null => {
  const query = text(properties.query);
  const showName = text(properties.showName);
  const view = text(properties.view);
  const genre = text(properties.genre);
  const page = number(properties.page);
  const totalCount = number(properties.totalCount);
  const userId = text(properties.userId);

  switch (type) {
    case 'page_viewed':
      return ({ search: 'Поиск сериалов', favorites: 'Избранное', login: 'Вход', analytics: 'Аналитика' } as Record<string, string>)[view ?? ''] ?? view;
    case 'search_completed':
      return [query ? `Запрос: «${query}»` : null, totalCount !== null ? `Найдено: ${totalCount}` : null].filter(Boolean).join(' · ');
    case 'search_input_changed':
    case 'search_submitted':
    case 'search_failed': return query ? `«${query}»` : null;
    case 'genre_selected': return genre ?? 'Все жанры';
    case 'pagination_changed': return page === null ? null : `Страница ${page}`;
    case 'favorite_added':
    case 'favorite_removed':
    case 'favorite_auth_required':
    case 'show_opened': return showName;
    case 'analytics_user_selected': return userId;
    case 'analytics_period_changed':
      return [text(properties.from), text(properties.to)].filter(Boolean).join(' — ') || 'Весь период';
    default: return null;
  }
};
