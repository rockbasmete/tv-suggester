import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { App } from './App';
import { fetchMock, mockFetchSuccess } from './appTestFixtures';
import { EventSourceTestDouble } from './eventSourceTestDouble';

const advance = async (ms: number) => {
  await act(async () => { await vi.advanceTimersByTimeAsync(ms); });
};

const emitFlag = (enabled: boolean) => {
  act(() => EventSourceTestDouble.emitFeatureFlags({ 'show-card-v2': enabled }));
};

const getCard = () => screen.getByText('Alpha Show').closest('article');

describe('App: Feature Flags', () => {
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

  it('меняет дизайн карточек по SSE без перезагрузки', async () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText('Поиск сериала'), { target: { value: 'show' } });
    await advance(500);

    expect(getCard()).toHaveAttribute('data-variant', 'classic');
    expect(EventSourceTestDouble.instances[0].url).toBe('/api/feature-flags/events');

    emitFlag(true);
    expect(getCard()).toHaveAttribute('data-variant', 'spotlight');

    emitFlag(false);
    expect(getCard()).toHaveAttribute('data-variant', 'classic');
  });

  it('закрывает SSE-подписку при размонтировании', () => {
    const { unmount } = render(<App />);
    const [source] = EventSourceTestDouble.instances;

    unmount();
    expect(source.close).toHaveBeenCalledOnce();
  });
});
