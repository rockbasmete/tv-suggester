import { openEventSource } from '../../core/openEventSource';

interface JsonEventOptions<T> {
  url: string;
  eventName: string;
  onData: (data: T) => void;
  onError?: (error: unknown) => void;
}

export const subscribeToJsonEvent = <T>({
  url, eventName, onData, onError,
}: JsonEventOptions<T>): (() => void) => {
  const source = openEventSource(url);
  const handleMessage = (event: Event) => {
    try {
      onData(JSON.parse((event as MessageEvent<string>).data) as T);
    } catch (error) {
      onError?.(error);
    }
  };

  source.addEventListener(eventName, handleMessage);
  if (onError) source.addEventListener('error', onError);

  return () => {
    source.removeEventListener(eventName, handleMessage);
    if (onError) source.removeEventListener('error', onError);
    source.close();
  };
};
