type ErrorPayload = { error?: { message?: string } };

const request = async <T>(url: string, init?: RequestInit): Promise<T> => {
  const response = await fetch(url, { credentials: 'include', ...init });

  if (!response.ok) {
    const payload = await response.json().catch(() => null) as ErrorPayload | null;
    throw new Error(payload?.error?.message ?? `Backend вернул статус ${response.status}`);
  }

  return (await response.json()) as T;
};

export const httpClient = {
  get: <T>(url: string, signal?: AbortSignal) => request<T>(url, { signal }),
  post: <T>(url: string, body?: unknown) => request<T>(url, {
    method: 'POST',
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  }),
};
