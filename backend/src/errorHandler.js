export const notFoundHandler = (request, response) => {
  response.status(404).json({ error: { message: 'Маршрут не найден.' } });
};

export const errorHandler = (error, request, response, next) => {
  const status = error.status ?? 500;
  if (status >= 500) console.error(error);

  const message = status < 500 || status === 502
    ? error.message
    : 'Внутренняя ошибка сервера.';

  response.status(status).json({ error: { message } });
};
