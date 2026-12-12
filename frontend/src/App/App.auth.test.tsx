import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { App } from './App';
import { fetchMock, mockFetchSuccess } from './appTestFixtures';

const advance = async (ms = 0) => {
  await act(async () => { await vi.advanceTimersByTimeAsync(ms); });
};

describe('App: авторизация', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    fetchMock.mockReset();
    mockFetchSuccess({ authenticated: false });
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('разрешает поиск, но ведёт на вход при добавлении избранного', async () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText('Поиск сериала'), { target: { value: 'show' } });
    await advance(500);

    expect(screen.getByText('Alpha Show')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Добавить «Alpha Show» в избранное' }));

    expect(screen.getByRole('heading', { name: 'Вход по email' })).toBeInTheDocument();
    expect(fetchMock.mock.calls.some(([url]) => url === '/api/favorites/toggle')).toBe(false);
  });

  it('входит по email, показывает пользователя и выполняет logout', async () => {
    render(<App />);
    await advance();
    fireEvent.click(screen.getByRole('button', { name: 'Войти' }));
    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'user@example.com' },
    });
    fireEvent.click(screen.getAllByRole('button', { name: 'Войти' }).at(-1)!);
    await advance();

    expect(screen.getByText('user@example.com')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Выйти' }));
    await advance();

    expect(screen.queryByText('user@example.com')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Войти' })).toBeInTheDocument();
  });

  it('показывает ошибку backend при некорректном email', async () => {
    render(<App />);
    await advance();
    fireEvent.click(screen.getByRole('button', { name: 'Войти' }));
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'invalid' } });
    fireEvent.submit(screen.getByLabelText('Email').closest('form')!);
    await advance();

    expect(screen.getByRole('alert')).toHaveTextContent('Введите корректный email');
    expect(screen.getByRole('heading', { name: 'Вход по email' })).toBeInTheDocument();
  });
});
