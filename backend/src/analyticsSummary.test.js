import { beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { clearAnalytics, saveAnalyticsEvent } from './analyticsStore.js';
import { getAnalyticsComparison, getAnalyticsHistory } from './analyticsService.js';

let id = 0;
const addEvent = (type, isAnonymous, view, occurredAt) => {
  id += 1;
  saveAnalyticsEvent({
    id: String(id),
    actorId: isAnonymous ? 'anonymous' : 'user@example.com',
    actorKey: isAnonymous ? 'browser-1' : 'user@example.com',
    email: isAnonymous ? null : 'user@example.com',
    isAnonymous,
    type,
    properties: view ? { view } : {},
    occurredAt: occurredAt ?? `2026-12-20T08:00:${String(id).padStart(2, '0')}.000Z`,
  });
};

describe('сводка аналитики', () => {
  beforeEach(() => {
    clearAnalytics();
    id = 0;
  });

  it('сравнивает группы и разделяет просмотры экранов', () => {
    addEvent('page_viewed', true, 'favorites');
    addEvent('page_viewed', true, 'favorites');
    addEvent('page_viewed', false, 'favorites');
    addEvent('favorite_added', false);

    const comparison = getAnalyticsComparison();
    const views = comparison.find((item) => item.key === 'page_viewed.favorites');
    assert.deepEqual(views, {
      key: 'page_viewed.favorites', anonymousCount: 2, authenticatedCount: 1,
    });

    const history = getAnalyticsHistory('anonymous');
    assert.deepEqual(history.summary, [{ key: 'page_viewed.favorites', count: 2 }]);
    assert.deepEqual(getAnalyticsHistory('user@example.com').summary, [
      { key: 'favorite_added', count: 1 },
      { key: 'page_viewed.favorites', count: 1 },
    ]);
  });

  it('фильтрует обе сводки по границам периода включительно', () => {
    addEvent('app_opened', true, null, '2026-12-09T23:59:59.999Z');
    addEvent('page_viewed', true, 'favorites', '2026-12-10T00:00:00.000Z');
    addEvent('favorite_auth_required', true, null, '2026-12-20T23:59:59.999Z');
    addEvent('search_completed', true, null, '2026-12-21T00:00:00.000Z');
    addEvent('favorite_added', false, null, '2026-12-15T12:00:00.000Z');
    const period = { from: '2026-12-10T00:00:00.000Z', to: '2026-12-20T23:59:59.999Z' };

    assert.deepEqual(getAnalyticsComparison(period), [
      { key: 'favorite_added', anonymousCount: 0, authenticatedCount: 1 },
      { key: 'favorite_auth_required', anonymousCount: 1, authenticatedCount: 0 },
      { key: 'page_viewed.favorites', anonymousCount: 1, authenticatedCount: 0 },
    ]);

    const history = getAnalyticsHistory('anonymous', period);
    assert.deepEqual(history.events.map((event) => event.id), ['2', '3']);
    assert.deepEqual(history.summary, [
      { key: 'favorite_auth_required', count: 1 },
      { key: 'page_viewed.favorites', count: 1 },
    ]);
    assert.equal(history.user.eventCount, 4);

    const empty = getAnalyticsHistory('anonymous', { from: '2027-01-01T00:00:00.000Z' });
    assert.deepEqual(empty.events, []);
    assert.deepEqual(empty.summary, []);
  });
});
