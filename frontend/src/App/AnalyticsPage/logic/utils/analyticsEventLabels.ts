import type { AnalyticsEventType } from '../../../../types/analytics';

export const analyticsEventLabels: Record<AnalyticsEventType, string> = {
  app_opened: 'Открыл приложение',
  page_viewed: 'Открыл экран',
  search_input_changed: 'Изменил поисковый запрос',
  search_submitted: 'Запустил поиск',
  search_cleared: 'Очистил поиск',
  search_completed: 'Получил результаты поиска',
  search_failed: 'Столкнулся с ошибкой поиска',
  genre_selected: 'Изменил фильтр жанра',
  pagination_changed: 'Перешёл по пагинации',
  favorite_added: 'Добавил сериал в избранное',
  favorite_removed: 'Удалил сериал из избранного',
  favorite_auth_required: 'Попытался добавить сериал без входа',
  show_opened: 'Открыл страницу сериала',
  login_succeeded: 'Вошёл в аккаунт',
  login_failed: 'Не смог войти в аккаунт',
  logout_clicked: 'Вышел из аккаунта',
  analytics_user_selected: 'Открыл историю пользователя',
  analytics_refreshed: 'Обновил данные аналитики',
  analytics_period_changed: 'Изменил период аналитики',
};
