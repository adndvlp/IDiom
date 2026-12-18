import {useMemo, useRef, useState} from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import dayMobile from '../artwork/day-mobile.webp';
import nightMobile from '../artwork/night-mobile.webp';
import Icon from '../components/Icon';
import Availability from '../components/atlas/Availability';
import LanguageFilter from '../components/atlas/LanguageFilter';
import LanguageTile, {matchesName} from '../components/atlas/LanguageTile';
import {SearchButton} from '../components/navigation/SearchDialog';
import {useNavigation, useNavigationText} from '../components/navigation/navigation';

export default function Home() {
  const {languages, planned, locale} = useNavigation();
  const text = useNavigationText();
  const [list, setList] = useState(false);
  const [query, setQuery] = useState('');
  const catalogTitle = useRef<HTMLHeadingElement>(null);
  const published = languages.length > 0;
  const names = useMemo(() => typeof Intl.DisplayNames === 'function'
    ? new Intl.DisplayNames([locale], {type: 'language'}) : undefined, [locale]);
  const upcoming = planned.filter((language) => matchesName(language, query, names));

  return <Layout title={text.homeTitle} description={text.interface.intro} noFooter>
    <Head>
      <link rel="preload" as="image" href={dayMobile} media="(max-width: 685px) and (prefers-color-scheme: light)"/>
      <link rel="preload" as="image" href={nightMobile} media="(max-width: 685px) and (prefers-color-scheme: dark)"/>
    </Head>
    <main className="idiom-home">
      <header className="idiom-hero">
        <h1>{text.homeTitle}</h1>
        <p>{text.interface.intro}</p>
        {published ? <SearchButton hero/> : <LanguageFilter value={query} onChange={setQuery}/>}
      </header>
      <section id="idiom-catalog" className="idiom-catalog" data-view={list ? 'list' : 'grid'} aria-label={text.catalog}>
        <div className="idiom-catalog-heading">
          <h2 tabIndex={-1} ref={catalogTitle}>
            <span className="idiom-full-title">{text.interface.catalog}</span>
            <span className="idiom-short-title">{text.catalog}</span>
          </h2>
          {!published && planned.length > 0 && <span className="idiom-preparing" id="planned-heading">
            <Icon name="clock" size={15}/>{text.planned}
          </span>}
          <div className="idiom-view" role="group" aria-label={text.interface.view}>
            {(['grid', 'list'] as const).map((view) => <button key={view} type="button" aria-label={text.interface[view]}
              title={text.interface[view]} aria-pressed={list === (view === 'list')} onClick={() => setList(view === 'list')}>
              <Icon name={view} size={18}/>
            </button>)}
          </div>
        </div>
        {published && <ul className="idiom-tiles">{languages.map((language) =>
          <li key={language.id}><LanguageTile language={language}/></li>)}</ul>}
        {planned.length > 0 && <section className="idiom-planned" aria-labelledby="planned-heading">
          {published && <h3 id="planned-heading"><Icon name="clock" size={18}/>{text.planned}</h3>}
          {upcoming.length > 0 && <ul className="idiom-tiles">{upcoming.map((language) =>
            <li key={language.id}><LanguageTile language={language}/></li>)}</ul>}
          <div role="status" className="idiom-filter-status">
            {!upcoming.length ? <p><Icon name="search" size={25}/>{text.noResults}</p> :
              query && <span className="idiom-visually-hidden">{upcoming.map(({label}) => label).join(', ')}</span>}
          </div>
          {!upcoming.length && <button type="button" className="idiom-button idiom-restore" onClick={() => {
            setQuery('');
            catalogTitle.current?.focus();
          }}>{text.interface.showAll}</button>}
        </section>}
        <Availability showEmpty={!published && !query}/>
      </section>
    </main>
  </Layout>;
}
