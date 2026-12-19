import { vi } from 'vitest';
import type { FeatureFlags } from '../types/featureFlag';

type Listener = (event: Event) => void;

export class EventSourceTestDouble {
  static instances: EventSourceTestDouble[] = [];
  private listeners = new Map<string, Set<Listener>>();
  readonly close = vi.fn();
  readonly url: string;

  constructor(url: string) {
    this.url = url;
    EventSourceTestDouble.instances.push(this);
  }

  addEventListener(type: string, listener: Listener) {
    const listeners = this.listeners.get(type) ?? new Set<Listener>();
    listeners.add(listener);
    this.listeners.set(type, listeners);
  }

  removeEventListener(type: string, listener: Listener) {
    this.listeners.get(type)?.delete(listener);
  }

  static emitFeatureFlags(flags: FeatureFlags) {
    const event = new MessageEvent('feature-flags', {
      data: JSON.stringify({ flags }),
    });
    this.instances.forEach((source) => {
      source.listeners.get('feature-flags')?.forEach((listener) => listener(event));
    });
  }
}

export const mockEventSource = () => {
  EventSourceTestDouble.instances = [];
  vi.stubGlobal('EventSource', EventSourceTestDouble);
};
