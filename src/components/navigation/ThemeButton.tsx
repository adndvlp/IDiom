import {useEffect} from 'react';
import {useColorMode} from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {readPreferences, rememberPalette} from '../../storage/preferences.mts';
import Icon from '../Icon';
import {useNavigationText} from './navigation';

export default function ThemeButton() {
  const {colorMode, setColorMode} = useColorMode();
  const {i18n: {locales}} = useDocusaurusContext();
  const text = useNavigationText().interface;
  const next = colorMode === 'light' ? 'dark' : 'light';

  useEffect(() => {
    // Honor the legacy IDiom preference on the first visit with the new theme switch.
    if (document.documentElement.dataset.themeChoice === 'system') {
      const palette = readPreferences(locales).palette;
      if (palette) setColorMode(palette);
    }
  }, [locales, setColorMode]);

  return <button type="button" className="idiom-tool idiom-theme" aria-label={text[next]} title={text[next]}
    onClick={() => {
      setColorMode(next);
      rememberPalette(next, locales);
    }}>
    <Icon name={next === 'dark' ? 'moon' : 'sun'} size={21}/>
  </button>;
}
