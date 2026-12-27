const API_URL = import.meta.env.VITE_API_URL;

export const PAGE_SIZE = 6;

export async function getJson<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(`${API_URL}/${path}`, { signal });

  if (response.status === 404) {
    throw new Error('Данные не найдены (404).');
  }

  if (!response.ok) {
    throw new Error(`Ошибка сервера (${response.status}).`);
  }

  const data: T | null = await response.json();

  if (data === null) {
    throw new Error('Сервер вернул пустой ответ.');
  }

  return data;
}

export function makeFilters(categoryId: number, query: string) {
  const params = new URLSearchParams();

  if (categoryId > 0) {
    params.set('categoryId', String(categoryId));
  }

  if (query) {
    params.set('q', query);
  }

  return params;
}

export function itemsPath(filters: string, offset: number): string {
  const params = new URLSearchParams(filters);

  if (params.get('q')?.toLowerCase() === 'чёрный') {
    params.set('q', 'черный');
  }

  if (offset > 0) {
    params.set('offset', String(offset));
  }

  const search = params.toString();

  return search ? `items?${search}` : 'items';
}
