import {createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState} from 'react';
import type {KeyboardEvent, ReactNode} from 'react';
import {useHistory, useLocation} from '@docusaurus/router';
import {searchCards, unpackSearch} from '../../domain/navigation/search.mts';
import type {SearchDocument} from '../../domain/navigation/types.mts';
import {useNavigation, useNavigationText} from './navigation';
import {Modal, useModal} from './Modal';
import Icon from '../Icon';
import SearchShortcut, {useSearchShortcut} from './SearchShortcut';

interface IndexState {scope: string; entries: SearchDocument[]; error: boolean}

const OpenSearch = createContext<((trigger: HTMLElement) => void) | undefined>(undefined);

export function SearchButton({hero = false}: {hero?: boolean}) {
  const show = useContext(OpenSearch);
  const text = useNavigationText();
  const {home} = useNavigation();
  const {pathname} = useLocation();
  if (!show) return null;
  const label = !hero && pathname === home ? text.interface.search : text.search;
  return <button type="button" className={hero ? 'idiom-query' : 'idiom-tool'} aria-label={label} title={text.search}
    aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k" onClick={(event) => show(event.currentTarget)}>
    <Icon name="search" size={hero ? 23 : 20}/>
    {hero ? <><span>{text.interface.findEntry}…</span><SearchShortcut/></> : <span>{text.interface.search}</span>}
  </button>;
}

export default function SearchDialog({children}: {children: ReactNode}) {
  const navigation = useNavigation();
  const text = useNavigationText();
  const history = useHistory();
  const location = useLocation();
  const {dialog, open, show, close, afterClose} = useModal();
  const input = useRef<HTMLInputElement>(null);
  const composing = useRef(false);
  const cache = useRef(new Map<string, SearchDocument[]>());
  const resultsId = useId();
  const [scope, setScope] = useState('');
  const [query, setQuery] = useState('');
  const [committed, setCommitted] = useState('');
  const [selected, setSelected] = useState(0);
  const [index, setIndex] = useState<IndexState>();
  const active = navigation.languages.find((language) => location.pathname.startsWith(language.path))?.id ?? '';

  const showSearch = useCallback((trigger?: HTMLElement) => {
    setScope(active);
    show(trigger);
    input.current?.focus();
  }, [active, show]);

  useSearchShortcut(showSearch);
  useEffect(() => {
    dialog.current?.close();
  }, [dialog, location.pathname]);

  const hasQuery = committed.trim().length > 0;
  useEffect(() => {
    if (!open || !hasQuery || !navigation.languages.length) return;
    const controller = new AbortController();
    const ids = scope ? [scope] : navigation.languages.map(({id}) => id);
    Promise.all(ids.map(async (id) => {
      const path = `${navigation.assets}search/${id}.json`;
      const stored = cache.current.get(path);
      if (stored) return stored;
      const response = await fetch(path, {signal: controller.signal});
      if (!response.ok) throw new Error('search index');
      const entries = unpackSearch(await response.json());
      cache.current.set(path, entries);
      return entries;
    })).then((entries) => {
      if (!controller.signal.aborted) setIndex({scope, entries: entries.flat(), error: false});
    }, () => {
      if (!controller.signal.aborted) setIndex({scope, entries: [], error: true});
    });
    return () => controller.abort();
  }, [open, hasQuery, scope, navigation]);

  const ready = index?.scope === scope ? index : undefined;
  const matches = useMemo(() => ready ? searchCards(ready.entries, committed, scope || undefined) : [], [ready, committed, scope]);

  function commit(value: string) {
    setCommitted(value);
    setSelected(0);
  }
  function navigate(path: string) {
    close();
    history.push(path);
  }
  function onKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || event.keyCode === 229 || composing.current || !matches.length) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      const next = (selected + direction + matches.length) % matches.length;
      setSelected(next);
      document.getElementById(`${resultsId}-${next}`)?.scrollIntoView({block: 'nearest'});
    }
    if (event.key === 'Enter' && matches[selected]) {
      event.preventDefault();
      navigate(matches[selected].path);
    }
  }

  return <OpenSearch.Provider value={showSearch}>
    {children}
    <Modal dialog={dialog} title={text.search} className="idiom-search" composing={composing} onClose={() => {
      afterClose(); setQuery(''); commit(''); composing.current = false; setIndex(undefined);
    }}>
      <div className="idiom-search-fields">
        <div className="idiom-search-input">
          <Icon name="search"/>
          <input ref={input} role="combobox" type="search" autoComplete="off" maxLength={128} dir="auto"
            aria-label={text.searchLabel} placeholder={text.searchLabel} aria-autocomplete="list" aria-controls={resultsId}
            aria-expanded={matches.length > 0} aria-activedescendant={matches[selected] ? `${resultsId}-${selected}` : undefined}
            value={query} onKeyDown={onKey} onChange={(event) => {
              setQuery(event.currentTarget.value);
              if (!composing.current) commit(event.currentTarget.value);
            }} onCompositionStart={() => {composing.current = true;}} onCompositionEnd={(event) => {
              composing.current = false;
              setQuery(event.currentTarget.value);
              commit(event.currentTarget.value);
            }}/>
        </div>
        <select aria-label={text.languageFilter} value={scope} onChange={(event) => {
          setScope(event.currentTarget.value); setIndex(undefined); setSelected(0);
        }}>
          <option value="">{text.all}</option>
          {navigation.languages.map(({id, label}) => <option key={id} value={id}>{label}</option>)}
        </select>
      </div>
      <div role="status" className="idiom-dialog-status">
        {!navigation.languages.length ? text.noSearch : !hasQuery ? text.interface.searchTip :
          ready?.error ? text.searchError : ready ? !matches.length && text.noResults : text.loading}
      </div>
      <ul id={resultsId} role="listbox" aria-label={text.search} className="idiom-results">
        {matches.map((match, i) => <li key={match.key} role="option" id={`${resultsId}-${i}`} aria-selected={selected === i}>
          <a href={match.path} tabIndex={-1} onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
            event.preventDefault(); navigate(match.path);
          }}>
            <strong>{match.title}</strong><small>{match.language} › {match.group}</small>
            {match.snippet && match.snippet !== match.title && <span>{match.snippet}</span>}
            <Icon name="arrow" size={18}/>
          </a>
        </li>)}
      </ul>
    </Modal>
  </OpenSearch.Provider>;
}
