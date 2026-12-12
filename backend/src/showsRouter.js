import { Router } from 'express';
import { parseShowsQuery } from './parseShowsQuery.js';
import { searchShows } from './searchShows.js';

export const showsRouter = Router();

showsRouter.get('/', async (request, response, next) => {
  const { value, error } = parseShowsQuery(request.query);

  if (error) {
    response.status(400).json({ error: { message: error } });
    return;
  }

  try {
    const result = await searchShows(value);
    response.json(result);
  } catch (requestError) {
    next(requestError);
  }
});
