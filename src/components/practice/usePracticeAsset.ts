import {useEffect, useState} from 'react';

export function usePracticeAsset<T>(path?: string) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<{data: T[]} | {error: true}>();
  useEffect(() => {
    if (!path) return;
    setState(undefined);
    const controller = new AbortController();
    void fetch(path, {signal: controller.signal}).then(async (response) => {
      if (!response.ok) throw new Error('Practice data unavailable');
      const data: unknown = await response.json();
      if (!Array.isArray(data)) throw new Error('Invalid practice data');
      if (!controller.signal.aborted) setState({data});
    }).catch(() => {
      if (!controller.signal.aborted) setState({error: true});
    });
    return () => controller.abort();
  }, [attempt, path]);
  return {state: path ? state : {data: [] as T[]}, retry: () => setAttempt((value) => value + 1)};
}
