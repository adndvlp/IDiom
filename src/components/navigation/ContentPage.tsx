import {useEffect, useId, useState} from 'react';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import {useHistory} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import {LocaleAnchor, LocaleDestinations} from '../localization/LocaleSelector';
import {ContextualEntry} from '../contextual/ContextualButton';
import CardReading from '../reading/CardReading';
import PracticeTrigger from '../practice/PracticeTrigger';
import CoverageTrigger from '../standards/CoverageTrigger';
import type {CardLink, LanguageNavigation, NavigationPage} from '../../domain/navigation/types.mts';
import {useLibrary} from './library-context';
import {useNavigation, useNavigationText} from './navigation';

type CardPage = Extract<NavigationPage, {kind: 'card'}>;

function CardLinks({cards, active}: {cards: CardLink[]; active?: string}) {
  return <ul className="idiom-card-list">
    {cards.map((card) => <li key={card.key}><Link to={card.path} autoAddBaseUrl={false}
      aria-current={card.key === active ? 'page' : undefined}>{card.title}</Link></li>)}
  </ul>;
}

function Sidebar({language, groupId, cardKey}: {language: LanguageNavigation; groupId?: string; cardKey?: string}) {
  const text = useNavigationText();
  const [open, setOpen] = useState(() => new Set(groupId ? [groupId] : []));
  const prefix = useId();
  function toggle(id: string) {
    setOpen((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
  return <aside className="idiom-sidebar">
    <nav aria-label={text.groups}>
      <Link className="idiom-sidebar-title" to={language.path} autoAddBaseUrl={false}>{language.label}</Link>
      {language.groups.map((group) => {
        const id = prefix + group.id;
        const expanded = open.has(group.id);
        return <div className="idiom-sidebar-group" key={group.id}>
          <div className="idiom-sidebar-row">
            <button type="button" aria-expanded={expanded} aria-controls={id} onClick={() => toggle(group.id)}>
              <span aria-hidden="true">{expanded ? '−' : '+'}</span>{group.label}
            </button>
            <Link to={group.path} autoAddBaseUrl={false} aria-label={group.label}>↗</Link>
          </div>
          <div id={id} hidden={!expanded}><CardLinks cards={group.cards} active={cardKey}/></div>
        </div>;
      })}
    </nav>
  </aside>;
}

function ReadCard({page}: {page: CardPage}) {
  const text = useNavigationText();
  const {entries, status, change} = useLibrary();
  const key = page.card.key;
  const favorite = Boolean(entries.find((entry) => entry.key === key)?.favorite);
  useEffect(() => {void change({kind: 'visit', key, at: Date.now()});}, [change, key]);
  return <>
    <div className="idiom-card-heading">
      <h1>{page.card.title}</h1>
      <button className="idiom-button idiom-favorite" type="button" disabled={status === 'loading'}
        aria-pressed={favorite} onClick={() => {void change({kind: 'toggle', key});}}>
        <span aria-hidden="true">{favorite ? '★' : '☆'}</span> {favorite ? text.unfavorite : text.favorite}
      </button>
    </div>
    <CardReading key={key} content={page}/>
    {page.practice && <div className="idiom-reading-section"><PracticeTrigger key={key} kind="exercise" cardId={key}/></div>}
    {page.equivalents.length > 0 && <details className="idiom-equivalents"><summary>{text.equivalents}</summary>
      <ul className="idiom-card-list">{page.equivalents.map((entry) => <li key={entry.key}>
        <Link to={entry.path} autoAddBaseUrl={false}>{entry.title}</Link> · {entry.language}
        {(entry.relation === 'partial' || entry.relation === 'functional') && <small>{text[entry.relation]}</small>}
        {entry.note && <small>{entry.note}</small>}
      </li>)}</ul>
    </details>}
  </>;
}

function Moved({page}: {page: Extract<NavigationPage, {kind: 'redirect'}>}) {
  const text = useNavigationText();
  const history = useHistory();
  const {siteConfig} = useDocusaurusContext();
  useEffect(() => {history.replace(page.to);}, [history, page.to]);
  return <Layout title={text.moved} noFooter>
    <Head><meta httpEquiv="refresh" content={`0;url=${page.to}`}/><meta name="robots" content="noindex"/>
      <link rel="canonical" href={siteConfig.url + page.to}/><meta property="og:url" content={siteConfig.url + page.to}/></Head>
    <main className="container idiom-reading"><h1>{text.moved}</h1>
      <Link to={page.to} autoAddBaseUrl={false}>{text.continue}</Link>
    </main>
  </Layout>;
}

export default function ContentPage({page, language}: {page: NavigationPage; language?: LanguageNavigation}) {
  const text = useNavigationText();
  const {home, locale} = useNavigation();
  const {siteConfig} = useDocusaurusContext();
  if (page.kind === 'redirect') return <Moved page={page}/>;
  const groupId = 'groupId' in page ? page.groupId : undefined;
  const group = language?.groups.find(({id}) => id === groupId);
  const title = page.kind === 'card' ? page.card.title : page.kind === 'fallback' ? text.fallback
    : page.kind === 'retired' ? text.retired : (group?.label ?? language?.label ?? text.languages);
  return <ContextualEntry.Provider value={page.contextual}>
    <LocaleDestinations.Provider value={page.localeDestinations}><Layout title={title} noFooter>
    <Head>
      <link rel="canonical" href={siteConfig.url + page.path}/>
      <meta property="og:url" content={siteConfig.url + page.path}/>
      <meta property="og:locale" content={locale}/>
      {(page.kind === 'fallback' || page.kind === 'retired') && <meta name="robots" content="noindex"/>}
      {page.kind === 'card' && <link rel="alternate" hrefLang={locale} href={siteConfig.url + page.path}/>}
      {page.kind === 'card' && page.alternates?.map((item) =>
        <link key={item.locale} rel="alternate" hrefLang={item.locale} href={siteConfig.url + item.path}/>)}
    </Head>
    <div className={'idiom-reading-layout' + (language ? ' idiom-has-sidebar' : '')}>
      {language && <Sidebar key={page.path} language={language} groupId={groupId} cardKey={'card' in page ? page.card.key : undefined}/>}
      <main className="idiom-reading">
        <nav aria-label={text.breadcrumb} className="idiom-breadcrumb">
          <Link to={home} autoAddBaseUrl={false}>{text.home}</Link>
          {language && page.kind !== 'language' && <Link to={language.path} autoAddBaseUrl={false}>{language.label}</Link>}
          {group && page.kind !== 'group' && <Link to={group.path} autoAddBaseUrl={false}>{group.label}</Link>}
          <span aria-current="page">{title}</span>
        </nav>
        {page.kind === 'card' ? <ReadCard page={page}/> : <h1>{title}</h1>}
        {page.kind === 'language' && language &&
          <div className="idiom-reading-section idiom-language-actions">
            <PracticeTrigger key={language.id} kind="agenda" languageId={language.id}
              language={language.label} hasExercises={page.practice === true}/>
            <CoverageTrigger key={`coverage-${language.id}`} languageId={language.id} hasStandards={page.standards === true}/>
          </div>}
        {page.kind === 'language' && language && <ul className="idiom-catalog-grid">
          {language.groups.map((entry) => <li key={entry.id}><Link to={entry.path} autoAddBaseUrl={false}>{entry.label}<span aria-hidden="true">↗</span></Link></li>)}
        </ul>}
        {page.kind === 'group' && group && <CardLinks cards={group.cards}/>}
        {page.kind === 'retired' && <p>{text.retiredHelp}</p>}
        {page.kind === 'fallback' && <><p>{text.fallbackHelp}</p><ul className="idiom-card-list">
          {page.alternates.map((item) => <li key={item.locale}>
            <LocaleAnchor destination={{...item, available: true}}/>
          </li>)}
        </ul></>}
      </main>
    </div>
    </Layout></LocaleDestinations.Provider>
  </ContextualEntry.Provider>;
}
