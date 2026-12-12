import {createElement, useEffect, useId, useState} from 'react';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import {useHistory} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import {LocaleAnchor, LocaleDestinations} from '../localization/LocaleSelector';
import type {MarkdownNode} from '../../domain/content/markdown.mts';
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

function Definition({nodes, references}: {nodes: MarkdownNode[]; references: CardPage['references']}) {
  return nodes.map((node, index) => {
    if (node.type === 'text') return <span key={index}>{node.value}</span>;
    if (node.type === 'inlineCode') return <code key={index}>{node.value}</code>;
    if (node.type === 'code') return <pre key={index}><code>{node.value}</code></pre>;
    if (node.type === 'break') return <br key={index}/>;
    if (node.type === 'thematicBreak') return <hr key={index}/>;
    if (!('children' in node)) return null;
    const children = <Definition nodes={node.children} references={references}/>;
    switch (node.type) {
      case 'paragraph': return <p key={index}>{children}</p>;
      case 'strong': return <strong key={index}>{children}</strong>;
      case 'emphasis': return <em key={index}>{children}</em>;
      case 'blockquote': return <blockquote key={index}>{children}</blockquote>;
      case 'listItem': return <li key={index}>{children}</li>;
      case 'list': return node.ordered ? <ol key={index} start={node.start ?? undefined}>{children}</ol> : <ul key={index}>{children}</ul>;
      case 'heading': return createElement(`h${Math.max(2, node.depth)}`, {key: index}, children);
      case 'link': {
        if (!node.url.startsWith('card:')) return <a key={index} href={node.url}>{children}</a>;
        const reference = references[node.url.slice(5)];
        return reference ? <Link key={index} to={reference.path} autoAddBaseUrl={false}>{children}</Link> : <span key={index}>{children}</span>;
      }
    }
  });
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
    <div className="idiom-definition"><Definition nodes={page.definition} references={page.references}/></div>
    {page.expressions.length > 0 && <div className="idiom-originals">
      {page.expressions.map((expression) => <p key={expression.id} lang={expression.lang} dir={expression.direction}>{expression.text}</p>)}
    </div>}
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
  return <LocaleDestinations.Provider value={page.localeDestinations}><Layout title={title} noFooter>
    <Head>
      <link rel="canonical" href={siteConfig.url + page.path}/>
      <meta property="og:url" content={siteConfig.url + page.path}/>
      <meta property="og:locale" content={locale}/>
      {(page.kind === 'fallback' || page.kind === 'retired') && <meta name="robots" content="noindex"/>}
      {page.kind === 'card' && <>
        <link rel="alternate" hrefLang={locale} href={siteConfig.url + page.path}/>
        {page.alternates?.map((item) => <link key={item.locale} rel="alternate" hrefLang={item.locale} href={siteConfig.url + item.path}/>)}
      </>}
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
  </Layout></LocaleDestinations.Provider>;
}
