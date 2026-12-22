import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { AnalyticsPage } from './AnalyticsPage/AnalyticsPage';
import { analyticsApi } from '../api/analyticsApi';
import type { AnalyticsEvent, AnalyticsUser } from '../types/analytics';

vi.mock('../api/analyticsApi', () => ({
  analyticsApi: { getUsers: vi.fn(), getHistory: vi.fn(), getComparison: vi.fn(), track: vi.fn() },
}));

const users: AnalyticsUser[] = [
  {
    id: 'anonymous', email: null, isAnonymous: true, eventCount: 1,
    lastActivityAt: '2026-12-19T10:00:00.000Z',
  },
  {
    id: 'user@example.com', email: 'user@example.com', isAnonymous: false, eventCount: 2,
    lastActivityAt: '2026-12-19T11:00:00.000Z',
  },
];

const events: AnalyticsEvent[] = [
  {
    id: '1', type: 'app_opened', properties: {},
    occurredAt: '2026-12-19T10:00:00.000Z',
  },
  {
    id: '2', type: 'search_completed',
    properties: { query: 'murder', totalCount: 4 },
    occurredAt: '2026-12-19T11:00:00.000Z',
  },
];

describe('AnalyticsPage', () => {
  beforeEach(() => {
    vi.mocked(analyticsApi.getUsers).mockResolvedValue({ users });
    vi.mocked(analyticsApi.getHistory).mockResolvedValue({
      user: users[1], events, summary: [{ key: 'search_completed', count: 2 }],
    });
    vi.mocked(analyticsApi.getComparison).mockResolvedValue({
      items: [{ key: 'search_completed', anonymousCount: 1, authenticatedCount: 2 }],
    });
    vi.mocked(analyticsApi.track).mockResolvedValue(undefined);
  });

  it('показывает сравнение, группы и персональную хронологию с графиком', async () => {
    render(<AnalyticsPage />);

    expect(await screen.findByText('Анонимные пользователи')).toBeInTheDocument();
    expect(screen.getByText('Сравнение активности')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /user@example\.com/ }));

    expect(await screen.findByRole('heading', { name: 'user@example.com' }))
      .toBeInTheDocument();
    expect(screen.getByText('Количество событий')).toBeInTheDocument();
    const items = screen.getAllByRole('listitem');
    expect(within(items[0]).getByText('Открыл приложение')).toBeInTheDocument();
    expect(within(items[1]).getByText('Получил результаты поиска')).toBeInTheDocument();
    expect(within(items[1]).getByText('Запрос: «murder» · Найдено: 4')).toBeInTheDocument();
    expect(analyticsApi.getHistory).toHaveBeenCalledWith(
      'user@example.com', {}, expect.any(AbortSignal),
    );
  });

  it('применяет и сбрасывает общий период графиков и истории', async () => {
    render(<AnalyticsPage />);
    await screen.findByText('Анонимные пользователи');
    fireEvent.click(screen.getByRole('button', { name: /user@example\.com/ }));

    fireEvent.change(screen.getByLabelText('С'), { target: { value: '2026-12-10' } });
    fireEvent.change(screen.getByLabelText('По'), { target: { value: '2026-12-20' } });
    const period = {
      from: new Date('2026-12-10T00:00:00.000').toISOString(),
      to: new Date('2026-12-20T23:59:59.999').toISOString(),
    };

    await waitFor(() => {
      expect(analyticsApi.getComparison).toHaveBeenLastCalledWith(period, expect.any(AbortSignal));
      expect(analyticsApi.getHistory).toHaveBeenLastCalledWith(
        'user@example.com', period, expect.any(AbortSignal),
      );
    });
    expect(analyticsApi.track).toHaveBeenCalledWith('analytics_period_changed', {
      from: '2026-12-10', to: '2026-12-20',
    });

    fireEvent.click(screen.getByRole('button', { name: 'Весь период' }));
    await waitFor(() => {
      expect(analyticsApi.getComparison).toHaveBeenLastCalledWith({}, expect.any(AbortSignal));
      expect(analyticsApi.getHistory).toHaveBeenLastCalledWith(
        'user@example.com', {}, expect.any(AbortSignal),
      );
    });
    expect(screen.getByRole('button', { name: 'Весь период' })).toBeDisabled();
  });

  it('выравнивает границы при обратном диапазоне', async () => {
    render(<AnalyticsPage />);
    await screen.findByText('Анонимные пользователи');

    fireEvent.change(screen.getByLabelText('С'), { target: { value: '2026-12-10' } });
    fireEvent.change(screen.getByLabelText('По'), { target: { value: '2026-12-01' } });

    expect(screen.getByLabelText('С')).toHaveValue('2026-12-01');
    expect(screen.getByLabelText('По')).toHaveValue('2026-12-01');
  });
});
