import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { App } from './App';
import { fetchMock, mockFetchSuccess } from './appTestFixtures';

const advance = async (ms: number) => {
  await act(async () => { await vi.advanceTimersByTimeAsync(ms); });
};

const search = async (value: string) => {
  fireEvent.change(screen.getByLabelText('Поиск сериала'), { target: { value } });
  await advance(500);
};

const searchCalls = () => fetchMock.mock.calls.filter(([url]) =>
  String(url).includes('/api/shows?'));

describe('App: поиск', () => {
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

  it('не запрашивает поиск до ввода запроса', () => {
    render(<App />);
    expect(searchCalls()).toHaveLength(0);
    expect(screen.getByText(/введите название сериала/i)).toBeInTheDocument();
  });

  it('отправляет один поисковый запрос после дебаунса', async () => {
    render(<App />);
    await search('murder');

    expect(searchCalls()).toHaveLength(1);
    expect(String(searchCalls()[0][0])).toContain('q=murder');
    expect(screen.getByText('Найдено шоу: 5')).toBeInTheDocument();
    expect(screen.getByText('Alpha Show')).toBeInTheDocument();
  });

  it('ждёт остановки ввода перед поиском', async () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText('Поиск сериала'), { target: { value: 'mu' } });
    await advance(200);
    expect(searchCalls()).toHaveLength(0);

    await advance(300);
    expect(searchCalls()).toHaveLength(1);
  });

  it('запрашивает у backend следующую страницу', async () => {
    render(<App />);
    await search('show');

    expect(within(screen.getByRole('list')).getAllByRole('listitem')).toHaveLength(3);
    expect(screen.queryByText('Delta Show')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Вперёд →' }));
    await advance(0);

    expect(within(screen.getByRole('list')).getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Delta Show')).toBeInTheDocument();
    expect(String(searchCalls().at(-1)?.[0])).toContain('page=2');
  });

  it('запрашивает у backend фильтрацию и её сброс', async () => {
    render(<App />);
    await search('show');

    fireEvent.click(screen.getByRole('button', { name: 'Comedy' }));
    await advance(0);

    expect(screen.getByText('Найдено шоу: 3')).toBeInTheDocument();
    expect(screen.queryByText('Gamma Show')).not.toBeInTheDocument();
    expect(String(searchCalls().at(-1)?.[0])).toContain('genre=Comedy');

    fireEvent.click(screen.getByRole('button', { name: 'Сбросить фильтр' }));
    await advance(0);
    expect(screen.getByText('Найдено шоу: 5')).toBeInTheDocument();
  });

  it('показывает ошибку поиска и повторяет запрос', async () => {
    render(<App />);
    await advance(0);
    const success = fetchMock.getMockImplementation();
    let shouldFail = true;
    fetchMock.mockImplementation((url: string, init?: RequestInit) => {
      if (shouldFail && url.includes('/api/shows?')) {
        shouldFail = false;
        return Promise.reject(new Error('network down'));
      }
      return success!(url, init);
    });
    await search('show');

    expect(screen.getByRole('alert')).toHaveTextContent(/не удалось загрузить/i);
    fireEvent.click(screen.getByRole('button', { name: 'Повторить' }));
    await advance(0);
    expect(screen.getByText('Alpha Show')).toBeInTheDocument();
  });
});
