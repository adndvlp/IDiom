import {useEffect, useState} from 'react';

export function useStaticCollection<T>(path?: string) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<{data: T[]} | {error: true}>();
  useEffect(() => {
    if (!path) return;
    setState(undefined);
    const controller = new AbortController();
    void fetch(path, {signal: controller.signal}).then(async (response) => {
      if (!response.ok) throw new Error('Static collection unavailable');
      const data: unknown = await response.json();
      if (!Array.isArray(data)) throw new Error('Invalid static collection');
      if (!controller.signal.aborted) setState({data});
    }).catch(() => {
      if (!controller.signal.aborted) setState({error: true});
    });
    return () => controller.abort();
  }, [attempt, path]);
  return {state: path ? state : {data: [] as T[]}, retry: () => setAttempt((value) => value + 1)};
}
