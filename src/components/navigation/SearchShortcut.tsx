import {useEffect, useState} from 'react';

export function useSearchShortcut(open: () => void) {
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k' ||
          document.querySelector('dialog[open]') || (event.target instanceof HTMLElement &&
            (event.target.isContentEditable || event.target.matches('input, textarea, select')))) return;
      event.preventDefault();
      open();
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, [open]);
}

export default function SearchShortcut() {
  const [mac, setMac] = useState(false);
  useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);
  return <kbd className="idiom-shortcut" aria-hidden="true">{mac ? '⌘' : 'Ctrl'} K</kbd>;
}
