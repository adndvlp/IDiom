import {useEffect, useRef, useState} from 'react';
import {translationTimeout} from '../../domain/translation/policy.mts';
import type {TranslationRelease} from '../../domain/translation/policy.mts';
import {browserIdentity, browserTranslation, findBrowserRelease, nativeTranslator, translationErrorKind} from '../../services/translation/browser.mts';
import type {Capability, TranslationProvider, TranslationRequest, TranslationResult} from '../../services/translation/types.mts';

type Session = {
  source: string; target: string; capability: Capability; provider?: TranslationProvider; prepared?: boolean;
};

type Work = {kind: 'preparing'; progress?: number} |
  {kind: 'running' | 'cancelled' | 'success' | 'unsupported' | 'quota' | 'timeout' | 'error'};
type Status = Work['kind'] | Capability | 'idle' | 'checking';

export function useFreeTranslation(active: boolean, releases: readonly TranslationRelease[], source: string, target: string) {
  const pairSelected = Boolean(source && target && source !== target);
  const accredited = releases.some((item) => item.source === source && item.target === target);
  const [session, setSession] = useState<Session>();
  const [attempt, setAttempt] = useState(0);
  const [work, setWork] = useState<Work>();
  const pending = useRef<{controller: AbortController; kind: 'preparing' | 'running'}>(undefined);
  const current = active && session?.source === source && session.target === target ? session : undefined;

  useEffect(() => {
    setSession(undefined);
    setWork(undefined);
    if (!active || !accredited) return;
    const scope = new AbortController();
    let provider: TranslationProvider | undefined;
    const timer = window.setTimeout(() => {
      scope.abort();
      setSession({source, target, capability: 'error'});
    }, translationTimeout);
    void (async () => {
      try {
        const api = nativeTranslator();
        const release = api && await findBrowserRelease(releases, browserIdentity(), source, target);
        if (scope.signal.aborted) return;
        provider = release ? browserTranslation(release, api) : undefined;
        const capability = await provider?.availability(source, target) ?? 'unsupported';
        if (!scope.signal.aborted) setSession({source, target, capability, provider});
      } catch {
        if (!scope.signal.aborted) setSession({source, target, capability: 'error'});
      } finally {
        window.clearTimeout(timer);
      }
    })();
    return () => {
      scope.abort();
      window.clearTimeout(timer);
      pending.current?.controller.abort();
      pending.current = undefined;
      void provider?.dispose().catch(() => {});
    };
  }, [active, accredited, attempt, releases, source, target]);

  function cancel(translationOnly = false) {
    const job = pending.current;
    if (!job) {
      setWork(undefined);
      return;
    }
    if (translationOnly && job.kind !== 'running') return;
    pending.current = undefined;
    job.controller.abort();
    setWork({kind: 'cancelled'});
  }

  async function prepare() {
    const provider = current?.provider;
    if (!provider || current.prepared || pending.current ||
        (current.capability !== 'ready' && current.capability !== 'download-required')) return;
    const job = {controller: new AbortController(), kind: 'preparing' as const};
    pending.current = job;
    setWork({kind: 'preparing'});
    try {
      await provider.prepare(source, target, job.controller.signal, (done, total) => {
        if (pending.current === job && total) setWork({kind: 'preparing', progress: Math.min(1, done / total)});
      });
      if (pending.current !== job) return;
      setSession({...current, prepared: true, capability: 'ready'});
      setWork(undefined);
    } catch (error) {
      if (pending.current === job) setWork({kind: translationErrorKind(error)});
    } finally {
      if (pending.current === job) pending.current = undefined;
    }
  }

  async function translate(request: TranslationRequest, onResult: (result: TranslationResult) => void) {
    const provider = current?.provider;
    if (!provider || !current.prepared || pending.current) return;
    const job = {controller: new AbortController(), kind: 'running' as const};
    pending.current = job;
    setWork({kind: 'running'});
    const timer = window.setTimeout(() => {
      if (pending.current !== job) return;
      pending.current = undefined;
      job.controller.abort(new DOMException('Translation timed out', 'TimeoutError'));
      setWork({kind: 'timeout'});
    }, translationTimeout);
    const {signal} = job.controller;
    signal.addEventListener('abort', () => window.clearTimeout(timer), {once: true});
    try {
      const response = await provider.translate(request, signal);
      if (pending.current !== job || response.requestId !== request.requestId) return;
      onResult(response);
      setWork({kind: 'success'});
    } catch (error) {
      if (pending.current === job) setWork({kind: translationErrorKind(error)});
    } finally {
      window.clearTimeout(timer);
      if (pending.current === job) pending.current = undefined;
    }
  }

  const status: Status = work?.kind ?? (!releases.length ? 'disabled' : !pairSelected ? 'idle'
    : !accredited ? 'disabled' : current?.capability ?? 'checking');
  return {
    status,
    progress: work?.kind === 'preparing' ? work.progress : undefined,
    busy: work?.kind === 'preparing' || work?.kind === 'running',
    prepared: current?.prepared === true,
    canPrepare: !current?.prepared && (current?.capability === 'ready' || current?.capability === 'download-required'),
    canRetryCheck: current?.capability === 'error',
    cancel,
    clear: () => { cancel(); setWork(undefined); },
    prepare,
    translate,
    retryCheck: () => setAttempt((value) => value + 1),
  };
}
