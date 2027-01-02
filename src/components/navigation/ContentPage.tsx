import {useEffect, useId, useState} from 'react';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import {useHistory} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import {LocaleAnchor, LocaleDestinations} from '../localization/LocaleSelector';
import {ContextualEntry} from '../contextual/ContextualButton';
import CardReading, {isExplained} from '../reading/CardReading';
import StudyText from '../reading/StudyText';
import PracticeTrigger from '../practice/PracticeTrigger';
import CoverageTrigger from '../standards/CoverageTrigger';
import {EntryCount, LanguageArt} from '../atlas/LanguageTile';
import Icon from '../Icon';
import type {CardLink, GroupNavigation, LanguageNavigation, NavigationPage} from '../../domain/navigation/types.mts';
import {useLibrary} from './library-context';
import {useNavigation, useNavigationText} from './navigation';

type CardPage = Extract<NavigationPage, {kind: 'card'}>;

function CardLinks({cards, active, plain}: {cards: CardLink[]; active?: string; plain?: boolean}) {
  const text = useNavigationText();
  return <ul className="idiom-card-list">
    {cards.map((card) => <li key={card.key}><Link to={card.path} autoAddBaseUrl={false}
      aria-current={card.key === active ? 'page' : undefined}>
      <span>{card.title}{card.fallback && <small>{text.fallback}</small>}</span>
      {!plain && <Icon name="right" size={16}/>}
    </Link></li>)}
  </ul>;
}

function Sidebar({language, groupId, cardKey}: {language: LanguageNavigation; groupId?: string; cardKey?: string}) {
  const text = useNavigationText();
  const [open, setOpen] = useState(() => new Set(groupId ? [groupId] : []));
  const prefix = useId();
  const toggled = (id: string) => (previous: Set<string>) => {
    const next = new Set(previous);
    if (!next.delete(id)) next.add(id);
    return next;
  };
  // A course lists the current level, or the first one with lessons, under its units.
  const levels = language.course?.levels.filter(({units}) => units.length) ?? [];
  const level = levels.find(({units}) => units.some(({lessons}) => lessons.includes(groupId ?? ''))) ?? levels[0];
  const units = level?.units ?? [{id: '', label: '', lessons: language.groups.map(({id}) => id)}];
  const [openUnits, setOpenUnits] = useState(() =>
    new Set([(units.find(({lessons}) => lessons.includes(groupId ?? '')) ?? units[0]).id]));
  return <aside className="idiom-sidebar">
    <nav aria-label={level ? text.course.lessons : text.groups} id="idiom-groups" tabIndex={-1}>
      <Link className="idiom-sidebar-title" to={language.path} autoAddBaseUrl={false}>
        <LanguageArt language={language}/><span>{language.label}</span>
      </Link>
      {/* Solo la unidad abierta lleva sus lecciones en la página, o su peso crecería con las del nivel. */}
      {units.map((unit) => <div key={unit.id}>
        {unit.label && <button type="button" className="idiom-sidebar-unit" aria-expanded={openUnits.has(unit.id)}
          onClick={() => setOpenUnits(toggled(unit.id))}>{unit.label}</button>}
        {openUnits.has(unit.id) && language.groups.filter((group) => unit.lessons.includes(group.id)).map((group) => {
          const id = prefix + group.id;
          const expanded = open.has(group.id);
          return <div className="idiom-sidebar-group" key={group.id}>
            {/* Las flechas están en la hoja de estilos: dos por lección pesaban más que los títulos en todas las páginas. */}
            <div className="idiom-sidebar-row">
              <button type="button" aria-expanded={expanded} aria-controls={id} onClick={() => setOpen(toggled(group.id))}>{group.label}</button>
              <Link to={group.path} autoAddBaseUrl={false} aria-label={group.label} title={group.label}/>
            </div>
            {/* Cada página de un curso lleva solo las fichas de su lección, o su peso crecería con el curso entero. */}
            <div id={id} hidden={!expanded}>{(expanded || !level) && <CardLinks cards={group.cards} active={cardKey} plain/>}</div>
          </div>;
        })}
      </div>)}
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
        <span>{card.group === current.group ? card.title : `${card.group}: ${card.title}`}</span>
      </Link>)}
  </nav>;
}

function CourseIndex({language, course}: {language: LanguageNavigation; course: NonNullable<LanguageNavigation['course']>}) {
  const text = useNavigationText();
  const {locale} = useNavigation();
  const id = useId();
  const lessons = new Map(language.groups.map((group) => [group.id, group]));
  const upcoming = course.levels.filter(({units}) => !units.length);
  return <>
    {course.levels.filter(({units}) => units.length).map((level) => <section key={level.id} className="idiom-index idiom-level"
      aria-labelledby={id + level.id}>
      <h2 id={id + level.id}>{level.label}</h2>
      <p>{level.goal}</p>
      {level.units.map((unit) => <div key={unit.id}>
        <h3>{unit.label}</h3>
        <ol className="idiom-group-index idiom-lessons">
          {unit.lessons.map((lesson) => lessons.get(lesson)!).map((lesson) => <li key={lesson.id}>
            <Link to={lesson.path} autoAddBaseUrl={false} data-number={lesson.number ?? '•'}>
              <strong>{lesson.label}<small>{lesson.goal}</small></strong><Icon name="arrow"/>
            </Link>
          </li>)}
        </ol>
      </div>)}
    </section>)}
    {upcoming.length > 0 && <section className="idiom-index idiom-upcoming" aria-labelledby={`${id}upcoming`}>
      <h2 id={`${id}upcoming`}>{text.planned}</h2>
      <ol>{upcoming.map((level) => <li key={level.id}>
        <strong>{level.label}</strong><span>{level.goal}</span><small>{level.words.toLocaleString(locale)} {text.course.words}</small>
      </li>)}</ol>
    </section>}
  </>;
}

function Writing({lesson, lang}: {lesson: GroupNavigation; lang: string}) {
  const text = useNavigationText();
  const id = useId();
  return <section className="idiom-index" aria-labelledby={id}>
    <h2 id={id}>{text.course.writing}</h2>
    <p className="idiom-writing">{Array.from(lesson.writing!).map((character) => <span key={character} lang={lang}>{character}</span>)}</p>
  </section>;
}

function ReadCard({page, lang}: {page: CardPage; lang: string}) {
  const text = useNavigationText();
  const {entries, status, change} = useLibrary();
  const key = page.card.key;
  const favorite = Boolean(entries.find((entry) => entry.key === key)?.favorite);
  useEffect(() => {void change({kind: 'visit', key, at: Date.now()});}, [change, key]);
  return <>
    <div className="idiom-card-heading">
      <h1 className={isExplained(page) ? undefined : 'idiom-visually-hidden'}><StudyText text={page.card.title} lang={lang}/></h1>
      <div className="idiom-card-actions">
        <button className="idiom-button idiom-favorite" type="button" disabled={status === 'loading'}
          title={favorite ? text.unfavorite : text.favorite} aria-label={favorite ? text.unfavorite : text.favorite}
          aria-pressed={favorite} onClick={() => {void change({kind: 'toggle', key});}}>
          <Icon name="bookmark" filled={favorite}/>
        </button>
        {page.practice && <PracticeTrigger key={key} kind="exercise" cardId={key}/>}
      </div>
    </div>
    <CardReading key={key} content={page} lang={lang}/>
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
  const course = language?.course;
  // Lesson cards share short titles, so the tab also names the lesson.
  const pageTitle = page.kind === 'card' && course && group ? `${title} · ${group.label}` : title;
  return <ContextualEntry.Provider value={page.contextual}>
    <LocaleDestinations.Provider value={page.localeDestinations}>
      <Layout title={pageTitle} noFooter>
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
              {language && <a href="#idiom-groups" className="idiom-jump"><Icon name="list" size={17}/>{course ? text.course.browse : text.interface.browseGroups}</a>}
            </div>
            {page.kind === 'card' ? <ReadCard page={page} lang={language!.tag}/> : <h1>{title}</h1>}
            {page.kind === 'group' && group?.goal && <p className="idiom-goal">{group.goal}</p>}
            {page.kind === 'language' && language &&
              <div className="idiom-language-actions">
                <PracticeTrigger key={language.id} kind="agenda" languageId={language.id}
                  language={language.label} hasExercises={page.practice === true}/>
                <CoverageTrigger key={`coverage-${language.id}`} languageId={language.id} hasStandards={page.standards === true}/>
              </div>}
            {page.kind === 'language' && course && <CourseIndex language={language} course={course}/>}
            {page.kind === 'language' && language && !course && <section className="idiom-index">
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
            {page.kind === 'group' && language && group?.writing && <Writing lesson={group} lang={language.tag}/>}
            {page.kind === 'card' && group && <AdjacentCards current={page.card}
              cards={course ? language.groups.flatMap(({cards}) => cards) : group.cards}/>}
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
