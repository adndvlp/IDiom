import {useEffect, useId, useMemo, useRef, useState} from 'react';
import type {KeyboardEvent, ReactNode} from 'react';
import {useHistory} from '@docusaurus/router';
import {matchCorpus, mergeCorpus} from '../../domain/contextual/lookup.mts';
import type {CorpusMatch} from '../../domain/contextual/lookup.mts';
import type {ContextDirection, ContextSeed, CorpusEntry} from '../../domain/contextual/types.mts';
import {Modal, useModal} from '../navigation/Modal';
import {useNavigation, useNavigationText} from '../navigation/navigation';
import {OpenContextual} from './ContextualButton';
import ContextualResult from './ContextualResult';
import FreeTranslation from './FreeTranslation';
import Icon from '../Icon';

type Tab = 'contextual' | 'free';
type CorpusLoad = {request: string; entries: CorpusEntry[]; error: boolean};

function useCorpus(assets: string, shards: readonly string[], retry: number) {
  const cache = useRef(new Map<string, CorpusEntry[]>());
  const [state, setState] = useState<CorpusLoad>();
  const request = shards.join(' ');
  useEffect(() => {
    if (!request) return;
    setState(undefined);
    const controller = new AbortController();
    const {signal} = controller;
    async function load(shard: string) {
      const cached = cache.current.get(shard);
      if (cached) return cached;
      const response = await fetch(`${assets}contextual/${shard}.json`, {signal});
      if (!response.ok) throw new Error('Corpus unavailable');
      const entries = await response.json() as CorpusEntry[];
      if (!Array.isArray(entries)) throw new Error('Invalid corpus');
      cache.current.set(shard, entries);
      return entries;
    }
    void Promise.all(request.split(' ').map(load)).then((loaded) => {
      if (!signal.aborted) setState({request, entries: mergeCorpus(loaded), error: false});
    }).catch(() => {
      if (!signal.aborted) setState({request, entries: [], error: true});
    });
    return () => controller.abort();
  }, [assets, request, retry]);
  return request && state?.request === request ? state : undefined;
}

function seededMatches(entries: CorpusEntry[], seed?: ContextSeed): CorpusMatch[] {
  if (!seed?.expressionId) return [];
  return entries.filter(({expression, references, examples}) => expression.id === seed.expressionId ||
    references.some((reference) => reference.cardKey === seed.cardKey && reference.primary) ||
    examples.some((example) => example.cardKey === seed.cardKey && example.id === seed.exampleId))
    .map((entry) => ({entry, via: 'context'}));
}

export default function ContextualProvider({children}: {children: ReactNode}) {
  const navigation = useNavigation();
  const text = useNavigationText().contextual;
  const history = useHistory();
  const {dialog, open, show, close, afterClose} = useModal();
  const composing = useRef(false);
  const id = useId();
  const [tab, setTab] = useState<Tab>('contextual');
  const [studied, setStudied] = useState('');
  const [seed, setSeed] = useState<ContextSeed>();
  const [language, setLanguage] = useState('');
  const [direction, setDirection] = useState<ContextDirection>('original');
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [selected, setSelected] = useState<string>();
  const [retry, setRetry] = useState(0);
  // Al abrir desde una ficha basta la partición de su nivel; una búsqueda consulta todas las del idioma.
  const all = navigation.languages.find(({id}) => id === language)?.corpus ?? [];
  const shards = seed?.shard ? [seed.shard] : all;
  const corpus = useCorpus(navigation.assets, open && tab === 'contextual' ? shards : [], retry);
  const matches = useMemo(() => corpus?.entries ? submitted
    ? matchCorpus(corpus.entries, submitted, direction) : seededMatches(corpus.entries, seed) : [], [corpus, submitted, direction, seed]);
  const current = matches.find(({entry}) => entry.key === selected) ?? matches[0];

  useEffect(() => {
    let path = history.location.pathname;
    return history.listen(({pathname}) => {
      if (pathname !== path) dialog.current?.close();
      path = pathname;
    });
  }, [dialog, history]);

  function clearSelection() {
    setSubmitted('');
    setSeed(undefined);
    setSelected(undefined);
  }

  function showContext(trigger: HTMLElement, target?: ContextSeed) {
    const active = navigation.languages.find(({path}) => history.location.pathname.startsWith(path));
    const seeded = target && navigation.languages.find(({id}) => id === target.languageId);
    setStudied(seeded?.tag ?? active?.tag ?? '');
    setLanguage(target?.languageId ?? active?.id ?? navigation.languages[0]?.id ?? '');
    setSeed(target);
    setSelected(target?.expressionId ? `${target.languageId}/${target.expressionId}` : undefined);
    setDirection('original');
    setQuery('');
    setSubmitted('');
    setTab('contextual');
    show(trigger);
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    const {key} = event;
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(key)) return;
    event.preventDefault();
    const next = key === 'Home' ? 'contextual' : key === 'End' ? 'free' : tab === 'contextual' ? 'free' : 'contextual';
    setTab(next);
    document.getElementById(`${id}-${next}-tab`)?.focus();
  }

  const message = !language ? text.empty : !corpus ? text.loading : corpus.error ? text.loadError
    : submitted && !matches.length ? text.noMatch : !current ? text.prompt : '';

  return <OpenContextual.Provider value={showContext}>
    {children}
    <Modal dialog={dialog} title={text.title} composing={composing} className="idiom-contextual" onClose={() => {
      composing.current = false;
      afterClose();
    }}>
      <div className="idiom-contextual-tabs" role="tablist" aria-label={text.title}>
        {(['contextual', 'free'] as const).map((item) => <button type="button" key={item} className="idiom-button" role="tab"
          id={`${id}-${item}-tab`} aria-selected={tab === item} aria-controls={`${id}-${item}`} tabIndex={tab === item ? 0 : -1}
          onClick={() => setTab(item)} onKeyDown={onTabKey}>{item === 'contextual' ? text.tab : text.free}</button>)}
      </div>
      <div role="tabpanel" id={`${id}-contextual`} aria-labelledby={`${id}-contextual-tab`} hidden={tab !== 'contextual'}>
        {language && <form className="idiom-contextual-form" onSubmit={(event) => {
          event.preventDefault();
          if (composing.current || !query.trim()) return;
          setSeed(undefined);
          setSelected(undefined);
          setSubmitted(query);
        }}>
          <div className="idiom-contextual-fields">
            <label>{text.language}<select value={language} onChange={(event) => {
              const chosen = navigation.languages.find(({id}) => id === event.currentTarget.value);
              if (!chosen) return;
              setLanguage(chosen.id);
              setStudied(chosen.tag);
              clearSelection();
            }}>
              {navigation.languages.map(({id, label}) => <option key={id} value={id}>{label}</option>)}
            </select></label>
            <label>{text.direction}<select value={direction} onChange={(event) => {
              setDirection(event.currentTarget.value === 'explanation' ? 'explanation' : 'original');
              clearSelection();
            }}>
              <option value="original">{text.original}</option><option value="explanation">{text.explanation}</option>
            </select></label>
          </div>
          <label>{text.label}<textarea rows={2} value={query} dir="auto" onChange={(event) => {
            setQuery(event.currentTarget.value);
            clearSelection();
          }} onCompositionStart={() => {composing.current = true;}} onCompositionEnd={() => {composing.current = false;}}/></label>
          <button className="idiom-button" type="submit" disabled={!query.trim()}><Icon name="search" size={17}/>{text.lookup}</button>
        </form>}
        {message && (language ? <p role="status">{message}</p> :
          <div className="idiom-empty"><Icon name="book" size={28}/><p role="status">{message}</p></div>)}
        {corpus?.error && <button className="idiom-button" type="button" onClick={() => setRetry((value) => value + 1)}>{text.retry}</button>}
        {matches.length > 1 && <ul className="idiom-contextual-matches" aria-label={text.variants}>
          {matches.map(({entry, via}) => <li key={entry.key}><button type="button" className="idiom-button"
            onClick={() => setSelected(entry.key)} aria-pressed={current?.entry.key === entry.key}>
            <bdi lang={entry.expression.lang} dir={entry.expression.direction}>{entry.expression.text}</bdi>
            {entry.localization && <span>{entry.localization.naturalTranslation}</span>}
            {via === 'term' && <small>{text.relatedTerm}</small>}
          </button></li>)}
        </ul>}
        {current && <>
          {current.via === 'term' && <p className="idiom-muted">{text.relatedTerm}</p>}
          <ContextualResult key={current.entry.key} entry={current.entry} seed={seed} onNavigate={close}/>
        </>}
      </div>
      <div role="tabpanel" id={`${id}-free`} aria-labelledby={`${id}-free-tab`} hidden={tab !== 'free'}>
        <FreeTranslation active={open && tab === 'free'} studied={studied} composing={composing}/>
      </div>
    </Modal>
  </OpenContextual.Provider>;
}
