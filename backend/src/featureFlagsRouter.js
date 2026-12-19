import { Router } from 'express';
import { getFeatureFlags, setFeatureFlag, watchFeatureFlags } from './featureFlagsService.js';
import { parseFeatureFlagUpdate } from './parseFeatureFlagUpdate.js';

export const featureFlagsRouter = Router();

featureFlagsRouter.get('/', (request, response) => {
  response.json(getFeatureFlags());
});

featureFlagsRouter.get('/set', (request, response, next) => {
  try {
    const { name, enabled } = parseFeatureFlagUpdate(request.query);
    response.json(setFeatureFlag(name, enabled));
  } catch (error) {
    next(error);
  }
});

featureFlagsRouter.get('/events', (request, response) => {
  response.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
  });

  const send = (payload) => {
    response.write(`event: feature-flags\ndata: ${JSON.stringify(payload)}\n\n`);
  };

  send(getFeatureFlags());
  const unsubscribe = watchFeatureFlags(send);
  const heartbeat = setInterval(() => response.write(': keepalive\n\n'), 25_000);

  request.on('close', () => {
    clearInterval(heartbeat);
    unsubscribe();
  });
});
