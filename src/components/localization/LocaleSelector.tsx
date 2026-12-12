import {createContext, useContext, useId} from 'react';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useHistorySelector} from '@docusaurus/theme-common';
import IconLanguage from '@theme/Icon/Language';
import type {LocaleDestination} from '../../domain/navigation/types.mts';
import {localeQuery} from '../../domain/localization/locale.mts';
import {rememberLocale} from '../../storage/preferences.mts';
import {useNavigation, useNavigationText} from '../navigation/navigation';

export const LocaleDestinations = createContext<LocaleDestination[] | undefined>(undefined);

export function LocaleAnchor({destination}: {destination: LocaleDestination}) {
  const {homes, locale} = useNavigation();
  const {i18n} = useDocusaurusContext();
  const {pathname} = useLocation();
  const search = useHistorySelector((history) => history.location.search);
  const hash = useHistorySelector((history) => history.location.hash);
  const text = useNavigationText();
  const hint = useId();
  const config = i18n.localeConfigs[destination.locale];
  let query = search;
  if (destination.path === homes[0].path) {
    const params = new URLSearchParams(search);
    params.set(localeQuery, destination.locale);
    query = '?' + params.toString();
  }
  return <>
    <a href={`${destination.path}${query}${hash}`} hrefLang={config.htmlLang}
      aria-current={destination.locale === locale && destination.path === pathname ? 'page' : undefined}
      aria-describedby={destination.available ? undefined : hint}
      onClick={(event) => {
        if (destination.available && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) {
          rememberLocale(destination.locale, i18n.locales);
        }
      }}><bdi lang={config.htmlLang}>{config.label}</bdi></a>
    {!destination.available && <small id={hint}>{text.localeUnavailable}</small>}
  </>;
}

export default function LocaleSelector() {
  const {homes, locale} = useNavigation();
  const {i18n} = useDocusaurusContext();
  const {pathname} = useLocation();
  const text = useNavigationText();
  const destinations = useContext(LocaleDestinations) ?? homes;
  const current = i18n.localeConfigs[locale];

  if (homes.length < 2) return null;
  return <details key={pathname} className="idiom-locale-selector" onKeyDown={(event) => {
    if (event.key !== 'Escape' || !event.currentTarget.open) return;
    event.currentTarget.open = false;
    event.currentTarget.querySelector('summary')?.focus();
  }}>
    <summary title={text.explanationLanguage} data-short-locale={locale.split('-')[0].toUpperCase()}>
      <IconLanguage/><bdi lang={current.htmlLang}>{current.label}</bdi>
    </summary>
    <ul aria-label={text.explanationLanguage}>
      {homes.map((home) => {
        const destination = destinations.find((item) => item.locale === home.locale) ?? home;
        return <li key={destination.locale}><LocaleAnchor destination={destination}/></li>;
      })}
    </ul>
  </details>;
}
