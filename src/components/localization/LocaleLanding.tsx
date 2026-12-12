import {useEffect, useRef} from 'react';
import {useHistory, useLocation} from '@docusaurus/router';
import {useNavigation} from '../navigation/navigation';
import {localeQuery, matchBrowserLocale} from '../../domain/localization/locale.mts';
import {readPreferences} from '../../storage/preferences.mts';

type LandingState = {idiomLocaleResolved?: boolean} | undefined;

export default function LocaleLanding() {
  const {locale, homes} = useNavigation();
  const history = useHistory<LandingState>();
  const location = useLocation<LandingState>();
  const initial = useRef(true);

  useEffect(() => {
    const first = initial.current;
    initial.current = false;
    const fallback = homes[0];
    if (locale !== fallback.locale || location.pathname !== fallback.path || location.state?.idiomLocaleResolved) return;

    const query = new URLSearchParams(location.search);
    const explicit = homes.find((home) => home.locale === query.get(localeQuery));
    const supported = homes.map((home) => home.locale);
    // The development server serves one locale at a time.
    const preferred = explicit?.locale ?? (first && process.env.NODE_ENV === 'production'
      ? readPreferences(supported).locale ?? matchBrowserLocale(navigator.languages, supported) : undefined);
    const destination = homes.find((home) => home.locale === preferred) ?? fallback;
    if (explicit) query.delete(localeQuery);
    const search = explicit ? query.toString() : location.search.slice(1);
    if (destination.locale !== locale) {
      window.location.replace(`${destination.path}${search ? '?' + search : ''}${location.hash}`);
      return;
    }
    history.replace({...location, search: search ? '?' + search : '', state: {...location.state, idiomLocaleResolved: true}});
  }, [history, homes, locale, location]);
  return null;
}
