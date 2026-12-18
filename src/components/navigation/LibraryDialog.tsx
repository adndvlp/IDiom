import {useEffect, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import {parseLibraryExport} from '../../storage/library-data.mts';
import type {LibrarySection} from '../../storage/library-data.mts';
import type {CardLink} from '../../domain/navigation/types.mts';
import {useLibrary} from './library-context';
import {Modal, useModal} from './Modal';
import {useNavigation, useNavigationText} from './navigation';
import Icon from '../Icon';

export default function LibraryDialog() {
  const navigation = useNavigation();
  const text = useNavigationText();
  const {dialog, open, show, close, afterClose} = useModal();
  const {entries, status, change} = useLibrary();
  const [section, setSection] = useState<LibrarySection>('favorites');
  const [cards, setCards] = useState<Record<string, CardLink>>();
  const [error, setError] = useState('');
  const [confirm, setConfirm] = useState(false);
  const importer = useRef<HTMLInputElement>(null);
  const hasEntries = entries.length > 0;

  useEffect(() => {
    if (!open || !hasEntries || cards) return;
    const controller = new AbortController();
    void fetch(`${navigation.assets}cards.json`, {signal: controller.signal}).then(async (response) => {
      if (!response.ok) throw new Error('library index');
      const index = await response.json() as Record<string, CardLink>;
      if (!controller.signal.aborted) setCards(index);
    }).catch(() => {if (!controller.signal.aborted) setError(text.libraryError);});
    return () => controller.abort();
  }, [cards, hasEntries, navigation.assets, open, text.libraryError]);

  const list = entries.filter((entry) => section === 'favorites' ? entry.favorite : entry.visitedAt > 0);
  const empty = section === 'favorites' ? text.noFavorites : text.noRecents;

  async function importFile(file?: File) {
    if (!file) return;
    try {
      if (file.size > 2_000_000) throw new Error('library file too large');
      const imported = parseLibraryExport(await file.text());
      await change({kind: 'import', entries: imported});
    } catch {
      setError(text.importError);
    }
  }

  function exportFile() {
    const file = new Blob([JSON.stringify({version: 1, entries}, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(file);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'idiom-library.json';
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <>
    <button type="button" className="idiom-tool" aria-label={text.library} title={text.library} aria-haspopup="dialog"
      onClick={(event) => show(event.currentTarget)}>
      <Icon name="bookmark"/><span>{text.interface.library}</span>
    </button>
    <Modal dialog={dialog} title={text.library} className="idiom-library" onClose={() => {afterClose(); setConfirm(false); setError('');}}>
      <div className="idiom-library-tabs" aria-label={text.library}>
        {(['favorites', 'recents'] as const).map((choice) => <button type="button" className="idiom-button" key={choice}
          aria-pressed={section === choice} onClick={() => {setSection(choice); setConfirm(false);}}>
          <Icon name={choice === 'favorites' ? 'bookmark' : 'clock'} size={17}/>{text[choice]}</button>)}
      </div>
      {status === 'memory' && <p role="status" className="idiom-muted">{text.memory}</p>}
      {error && <p role="alert">{error}</p>}
      {status === 'loading' ? <p role="status">{text.loading}</p> : list.length ?
        !cards && !error ? <p role="status">{text.loading}</p> : <ul className="idiom-results">
          {list.map(({key, favorite}) => {
            const card = cards?.[key];
            return <li key={key} className="idiom-library-entry">
              {card ? <Link to={card.path} autoAddBaseUrl={false} onClick={close}>
                <strong>{card.title}</strong><small>{card.language} › {card.group}</small>
                {card.fallback && <small>{text.fallback}</small>}
              </Link> : <span>{key}</span>}
              {favorite && <button className="idiom-icon-button" aria-label={`${text.unfavorite} · ${card?.title ?? key}`} onClick={() => {
                void change({kind: 'toggle', key});
              }}><Icon name="bookmark" filled/></button>}
            </li>;
          })}
        </ul> : <div className="idiom-empty">
          <Icon name={section === 'favorites' ? 'bookmark' : 'clock'} size={28}/>
          <p>{empty}</p>
          {section === 'favorites' && navigation.languages.length > 0 && <small>{text.interface.favoriteTip}</small>}
        </div>}
      <div className="idiom-library-actions">
        <input ref={importer} type="file" accept=".json,application/json" aria-label={text.import} hidden onChange={(event) => {
          const file = event.currentTarget.files?.[0];
          event.currentTarget.value = '';
          setError('');
          void importFile(file);
        }}/>
        <button type="button" className="idiom-button" disabled={status === 'loading' || !hasEntries}
          onClick={exportFile}><Icon name="download" size={16}/>{text.export}</button>
        <button type="button" className="idiom-button" onClick={() => importer.current?.click()}><Icon name="upload" size={16}/>{text.import}</button>
        {list.length > 0 && !confirm && <button type="button" className="idiom-button idiom-danger" onClick={() => setConfirm(true)}>{text.reset}</button>}
      </div>
      {confirm && <div className="idiom-library-actions" role="group" aria-label={text.resetConfirm}>
        <span>{text.resetConfirm}</span>
        <button type="button" className="idiom-button" onClick={() => setConfirm(false)}>{text.cancel}</button>
        <button type="button" className="idiom-button idiom-danger" onClick={() => {void change({kind: 'reset', section}); setConfirm(false);}}>{text.reset}</button>
      </div>}
    </Modal>
  </>;
}
