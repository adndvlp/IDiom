import {useCallback, useRef} from 'react';
import Icon from '../Icon';
import SearchShortcut, {useSearchShortcut} from '../navigation/SearchShortcut';
import {useNavigationText} from '../navigation/navigation';

export default function LanguageFilter({value, onChange}: {value: string; onChange: (query: string) => void}) {
  const text = useNavigationText().interface;
  const field = useRef<HTMLInputElement>(null);
  const focus = useCallback(() => field.current?.focus(), []);
  useSearchShortcut(focus);

  return <form className="idiom-query" role="search" onClick={focus} onSubmit={(event) => {
    event.preventDefault();
    document.querySelector<HTMLButtonElement>('#idiom-catalog .idiom-tile')?.focus();
  }}>
    <Icon name="search" size={23}/>
    <input ref={field} type="search" aria-label={text.findLanguage} aria-controls="idiom-catalog" maxLength={128}
      autoComplete="off" dir="auto" placeholder={text.findLanguage + '…'} aria-keyshortcuts="Control+k Meta+k"
      value={value} onChange={(event) => onChange(event.currentTarget.value)}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && !event.nativeEvent.isComposing) onChange('');
      }}/>
    {value ? <button type="button" className="idiom-icon-button" aria-label={text.clear}
      onClick={() => onChange('')}><Icon name="close"/></button> : <SearchShortcut/>}
  </form>;
}
