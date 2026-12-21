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
import {EntryCount, LanguageArt} from '../atlas/LanguageTile';
import Icon from '../Icon';
import type {CardLink, LanguageNavigation, NavigationPage} from '../../domain/navigation/types.mts';
import {useLibrary} from './library-context';
import {useNavigation, useNavigationText} from './navigation';

type CardPage = Extract<NavigationPage, {kind: 'card'}>;

function CardLinks({cards, active}: {cards: CardLink[]; active?: string}) {
  const text = useNavigationText();
  return <ul className="idiom-card-list">
    {cards.map((card) => <li key={card.key}><Link to={card.path} autoAddBaseUrl={false}
      aria-current={card.key === active ? 'page' : undefined}>
      <span>{card.title}{card.fallback && <small>{text.fallback}</small>}</span>
      <Icon name="right" size={16}/>
    </Link></li>)}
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
    <nav aria-label={text.groups} id="idiom-groups" tabIndex={-1}>
      <Link className="idiom-sidebar-title" to={language.path} autoAddBaseUrl={false}>
        <LanguageArt language={language}/><span>{language.label}</span>
      </Link>
      {language.groups.map((group) => {
        const id = prefix + group.id;
        const expanded = open.has(group.id);
        return <div className="idiom-sidebar-group" key={group.id}>
          <div className="idiom-sidebar-row">
            <button type="button" aria-expanded={expanded} aria-controls={id} onClick={() => toggle(group.id)}>
              <Icon name="right" size={16}/>{group.label}
            </button>
            <Link to={group.path} autoAddBaseUrl={false} aria-label={group.label} title={group.label}><Icon name="arrow" size={17}/></Link>
          </div>
          <div id={id} hidden={!expanded}><CardLinks cards={group.cards} active={cardKey}/></div>
        </div>;
      })}
      <a href="#idiom-page" className="idiom-return">{text.interface.backToTop}<Icon name="down" size={16}/></a>
    </nav>
  </aside>;
}

function AdjacentCards({cards, current}: {cards: CardLink[]; current: CardLink}) {
  const {interface: text} = useNavigationText();
  const position = cards.findIndex((card) => card.key === current.key);
  if (position < 0 || cards.length < 2) return null;
  return <nav className="idiom-adjacent" aria-label={text.more}>
    {[cards[position - 1], cards[position + 1]].map((card, index) => card &&
      <Link key={card.key} to={card.path} autoAddBaseUrl={false} rel={index ? 'next' : 'prev'}>
        <small><Icon name="arrow" size={16}/>{index ? text.next : text.previous}</small>
        <span>{card.title}</span>
      </Link>)}
  </nav>;
}

function ReadCard({page}: {page: CardPage}) {
  const text = useNavigationText();
  const {entries, status, change} = useLibrary();
  const key = page.card.key;
  const favorite = Boolean(entries.find((entry) => entry.key === key)?.favorite);
  useEffect(() => {void change({kind: 'visit', key, at: Date.now()});}, [change, key]);
  return <>
    <div className="idiom-card-heading">
      <h1 className="idiom-visually-hidden">{page.card.title}</h1>
      <div className="idiom-card-actions">
        <button className="idiom-button idiom-favorite" type="button" disabled={status === 'loading'}
          title={favorite ? text.unfavorite : text.favorite} aria-label={favorite ? text.unfavorite : text.favorite}
          aria-pressed={favorite} onClick={() => {void change({kind: 'toggle', key});}}>
          <Icon name="bookmark" filled={favorite}/>
        </button>
        {page.practice && <PracticeTrigger key={key} kind="exercise" cardId={key}/>}
      </div>
    </div>
    <CardReading key={key} content={page}/>
    {page.equivalents.length > 0 && <details className="idiom-equivalents"><summary>
      <Icon name="translate" size={18}/>{text.equivalents}<Icon name="down" size={17}/></summary>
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
    <LocaleDestinations.Provider value={page.localeDestinations}>
      <Layout title={title} noFooter>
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
          <main className="idiom-reading" id="idiom-page" tabIndex={-1}>
            <div className="idiom-path">
              <nav aria-label={text.breadcrumb} className="idiom-breadcrumb">
                <Link to={home} autoAddBaseUrl={false}>{text.home}</Link>
                {language && page.kind !== 'language' && <Link to={language.path} autoAddBaseUrl={false}>{language.label}</Link>}
                {group && page.kind !== 'group' && <Link to={group.path} autoAddBaseUrl={false}>{group.label}</Link>}
                <span aria-current="page">{title}</span>
              </nav>
              {language && <a href="#idiom-groups" className="idiom-jump"><Icon name="list" size={17}/>{text.interface.browseGroups}</a>}
            </div>
            {page.kind === 'card' ? <ReadCard page={page}/> : <h1>{title}</h1>}
            {page.kind === 'language' && language &&
              <div className="idiom-language-actions">
                <PracticeTrigger key={language.id} kind="agenda" languageId={language.id}
                  language={language.label} hasExercises={page.practice === true}/>
                <CoverageTrigger key={`coverage-${language.id}`} languageId={language.id} hasStandards={page.standards === true}/>
              </div>}
            {page.kind === 'language' && language && <section className="idiom-index">
              <h2>{text.groups}</h2>
              <ol className="idiom-group-index">
                {language.groups.map((entry) => <li key={entry.id}><Link to={entry.path} autoAddBaseUrl={false}>
                  <strong>{entry.label}</strong><EntryCount count={entry.cards.length}/><Icon name="arrow"/>
                </Link></li>)}
              </ol>
            </section>}
            {page.kind === 'group' && group && <section className="idiom-index">
              <h2><EntryCount count={group.cards.length}/></h2>
              <CardLinks cards={group.cards}/>
            </section>}
            {page.kind === 'card' && group && <AdjacentCards cards={group.cards} current={page.card}/>}
            {page.kind === 'retired' && <p>{text.retiredHelp}</p>}
            {page.kind === 'fallback' && <><p>{text.fallbackHelp}</p><ul className="idiom-alternates">
              {page.alternates.map((item) => <li key={item.locale}>
                <LocaleAnchor destination={{...item, available: true}}/>
              </li>)}
            </ul></>}
          </main>
          {language && <Sidebar key={page.path} language={language} groupId={groupId} cardKey={'card' in page ? page.card.key : undefined}/>}
        </div>
      </Layout>
    </LocaleDestinations.Provider>
  </ContextualEntry.Provider>;
}
