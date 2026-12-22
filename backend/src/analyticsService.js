import { randomUUID } from 'node:crypto';
import { listAnalyticsEvents, saveAnalyticsEvent } from './analyticsStore.js';
import { compareAnalyticsEvents, summarizeAnalyticsEvents } from './analyticsSummary.js';
import { filterAnalyticsEventsByPeriod } from './filterAnalyticsEventsByPeriod.js';

const toPublicEvent = ({ id, type, properties, occurredAt }) => ({
  id, type, properties, occurredAt,
});

const buildUser = (event, events) => ({
  id: event.actorId,
  email: event.email,
  isAnonymous: event.isAnonymous,
  eventCount: events.length,
  lastActivityAt: events.at(-1).occurredAt,
});

export const recordAnalyticsEvent = ({ user, anonymousId, type, properties }) => {
  const event = {
    id: randomUUID(),
    actorId: user?.email ?? 'anonymous',
    actorKey: user?.email ?? anonymousId,
    email: user?.email ?? null,
    isAnonymous: !user,
    type,
    properties,
    occurredAt: new Date().toISOString(),
  };

  saveAnalyticsEvent(event);
  return toPublicEvent(event);
};

export const getAnalyticsUsers = () => {
  const groups = new Map();

  listAnalyticsEvents().forEach((event) => {
    const group = groups.get(event.actorId) ?? [];
    group.push(event);
    groups.set(event.actorId, group);
  });

  return [...groups.values()]
    .map((events) => buildUser(events[0], events))
    .sort((a, b) => Number(b.isAnonymous) - Number(a.isAnonymous)
      || b.lastActivityAt.localeCompare(a.lastActivityAt));
};

export const getAnalyticsComparison = (period) => compareAnalyticsEvents(
  filterAnalyticsEventsByPeriod(listAnalyticsEvents(), period),
);

export const getAnalyticsHistory = (userId, period) => {
  const user = getAnalyticsUsers().find((item) => item.id === userId);
  if (!user) return null;

  const userEvents = listAnalyticsEvents().filter((event) => event.actorId === userId);
  const events = filterAnalyticsEventsByPeriod(userEvents, period);
  return {
    user,
    events: events.map(toPublicEvent),
    summary: summarizeAnalyticsEvents(events),
  };
};
