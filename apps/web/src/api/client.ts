const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000';

interface RequestOptions extends RequestInit {
  token?: string;
}

export const apiClient = async <T>(path: string, options: RequestOptions = {}): Promise<T> => {
  const headers = new Headers(options.headers ?? {});
  headers.set('Content-Type', 'application/json');

  if (options.token) {
    headers.set('Authorization', `Bearer ${options.token}`);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    const errorBody = (await response.json().catch(() => ({ message: 'Request failed' }))) as { message?: string };
    throw new Error(errorBody.message ?? 'Request failed');
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
};
