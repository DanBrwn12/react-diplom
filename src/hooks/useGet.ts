import { useEffect, useState } from 'react';
import { getJson } from '../api/shop';

interface Result<T> {
  path: string;
  data: T | null;
  error: string;
}

export function useGet<T>(path: string) {
  const [result, setResult] = useState<Result<T> | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    async function load() {
      try {
        const data = await getJson<T>(path, signal);

        if (!signal.aborted) {
          setResult({ path, data, error: '' });
        }
      } catch (error) {
        if (signal.aborted) return;

        let message = 'Не удалось загрузить данные. Проверьте соединение.';

        if (error instanceof SyntaxError) {
          message = 'Сервер вернул некорректные данные.';
        } else if (error instanceof Error && !(error instanceof TypeError)) {
          message = error.message;
        }

        setResult({ path, data: null, error: message });
      }
    }

    load();

    return () => controller.abort();
  }, [path, attempt]);

  function retry() {
    setResult(null);
    setAttempt((previous) => previous + 1);
  }

  const current = result?.path === path ? result : null;

  return {
    data: current?.data ?? null,
    error: current?.error ?? '',
    loading: current === null,
    retry,
  };
}
