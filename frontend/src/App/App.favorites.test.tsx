import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { App } from './App';
import { fetchMock, mockFetchSuccess } from './appTestFixtures';

const advance = async (ms = 0) => {
  await act(async () => { await vi.advanceTimersByTimeAsync(ms); });
};

const search = async () => {
  fireEvent.change(screen.getByLabelText('Поиск сериала'), { target: { value: 'show' } });
  await advance(500);
};

describe('App: избранное', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    fetchMock.mockReset();
    mockFetchSuccess();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('добавляет шоу, обновляет счётчик и показывает Toast', async () => {
    render(<App />);
    await search();

    fireEvent.click(screen.getByRole('button', { name: 'Добавить «Alpha Show» в избранное' }));
    await advance();

    expect(screen.getByRole('status')).toHaveTextContent('добавлено в избранное');
    expect(screen.getByLabelText('Количество избранных: 1')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Удалить «Alpha Show» из избранного' }))
      .toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(screen.getByRole('button', { name: 'Закрыть уведомление' }));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('показывает список избранного и удаляет из него шоу', async () => {
    render(<App />);
    await search();
    fireEvent.click(screen.getByRole('button', { name: 'Добавить «Alpha Show» в избранное' }));
    await advance();

    fireEvent.click(screen.getByRole('button', { name: /Избранное/ }));
    expect(screen.getByRole('heading', { name: 'Избранное' })).toBeInTheDocument();
    expect(screen.getByText('Alpha Show')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Удалить «Alpha Show» из избранного' }));
    await advance();

    expect(screen.getByRole('status')).toHaveTextContent('удалено из избранного');
    expect(screen.getByText(/В избранном пока ничего нет/)).toBeInTheDocument();
    expect(screen.getByLabelText('Количество избранных: 0')).toBeInTheDocument();
  });

  it('показывает пустое состояние избранного', async () => {
    render(<App />);
    await advance();

    fireEvent.click(screen.getByRole('button', { name: /Избранное/ }));
    expect(screen.getByText(/В избранном пока ничего нет/)).toBeInTheDocument();
  });

  it('показывает ошибку при неудачном изменении избранного', async () => {
    render(<App />);
    await search();
    fetchMock.mockRejectedValueOnce(new Error('network down'));

    fireEvent.click(screen.getByRole('button', { name: 'Добавить «Alpha Show» в избранное' }));
    await advance();

    expect(screen.getByRole('alert')).toHaveTextContent('Не удалось изменить избранное');
    expect(screen.getByLabelText('Количество избранных: 0')).toBeInTheDocument();
  });
});
