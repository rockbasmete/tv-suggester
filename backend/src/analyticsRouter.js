import { randomUUID } from 'node:crypto';
import { Router } from 'express';
import { getCurrentUser } from './authService.js';
import { getSessionToken } from './sessionCookie.js';
import { getAnonymousId, setAnonymousCookie } from './anonymousCookie.js';
import { parseAnalyticsEvent } from './parseAnalyticsEvent.js';
import { parseAnalyticsPeriod } from './parseAnalyticsPeriod.js';
import {
  getAnalyticsComparison,
  getAnalyticsHistory,
  getAnalyticsUsers,
  recordAnalyticsEvent,
} from './analyticsService.js';

export const analyticsRouter = Router();
const PERIOD_ERROR = 'Некорректный период аналитики.';

analyticsRouter.post('/events', (request, response, next) => {
  try {
    const input = parseAnalyticsEvent(request.body);
    if (!input) {
      response.status(400).json({ error: { message: 'Некорректное событие аналитики.' } });
      return;
    }

    const user = getCurrentUser(getSessionToken(request));
    let anonymousId = getAnonymousId(request);
    if (!user && !anonymousId) {
      anonymousId = randomUUID();
      setAnonymousCookie(response, anonymousId);
    }

    const event = recordAnalyticsEvent({ user, anonymousId, ...input });
    response.status(201).json({ event });
  } catch (error) {
    next(error);
  }
});

analyticsRouter.get('/summary', (request, response) => {
  const period = parseAnalyticsPeriod(request.query);
  if (!period) {
    response.status(400).json({ error: { message: PERIOD_ERROR } });
    return;
  }
  response.json({ items: getAnalyticsComparison(period) });
});

analyticsRouter.get('/users', (request, response) => {
  response.json({ users: getAnalyticsUsers() });
});

analyticsRouter.get('/users/:userId/events', (request, response) => {
  const period = parseAnalyticsPeriod(request.query);
  if (!period) {
    response.status(400).json({ error: { message: PERIOD_ERROR } });
    return;
  }

  const history = getAnalyticsHistory(request.params.userId, period);
  if (!history) {
    response.status(404).json({ error: { message: 'История пользователя не найдена.' } });
    return;
  }
  response.json(history);
});
