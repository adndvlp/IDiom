import {useState} from 'react';
import Link from '@docusaurus/Link';
import {coverageProgress, editionKey} from '../../domain/standards/coverage.mts';
import type {CoverageEdition, CoverageLocation, CoverageRequirement, CoverageScope, StandardSource} from '../../domain/standards/types.mts';
import type {ReviewEvent} from '../../learning/types.mts';
import {useLibrary} from '../navigation/library-context';
import {useNavigation, useNavigationText} from '../navigation/navigation';
import {useStaticCollection} from '../navigation/useStaticCollection';
import {useReviews} from '../practice/useReviews';
import {useStudy} from './useStudy';

interface PersonalProgress {
  visited: ReadonlySet<string>;
  marks: ReadonlySet<string>;
  events: readonly ReviewEvent[];
  toggle: (requirementId: string, studied: boolean) => void;
  loading: boolean;
}

interface SectionsProps {
  scopes: readonly CoverageScope[];
  location: CoverageLocation;
  sources: ReadonlyMap<string, StandardSource>;
  close: () => void;
  progress?: PersonalProgress;
}

function Reference({source, locator}: {source?: StandardSource; locator: string}) {
  return source ? <a href={source.url}>{source.title} · {locator}</a> : <span>{locator}</span>;
}

function RequirementRow({requirement, source, close, personal, toggle, loading}: {
  requirement: CoverageRequirement;
  source?: StandardSource;
  close: () => void;
  personal?: {visited: boolean; studied: boolean; evidenced: boolean};
  toggle?: (requirementId: string, studied: boolean) => void;
  loading?: boolean;
}) {
  const text = useNavigationText().standards;
  const {id, description, coverage, locator, cards, evidence} = requirement;
  return <li className="idiom-coverage-requirement">
    <h4>{description ?? id}</h4>
    {!description && <p>{text.descriptionPending}</p>}
    <p><strong>{text[coverage]}</strong> · <Reference source={source} locator={locator}/></p>
    {cards.length > 0 && <ul className="idiom-coverage-cards">
      {cards.map((card) => <li key={card.key}><Link to={card.path} autoAddBaseUrl={false} onClick={close}>{card.title}</Link></li>)}
    </ul>}
    <p>{evidence ? text.rubric[evidence.rule] : text.noEvidence}</p>
    {personal && toggle && <div className="idiom-coverage-progress">
      {(cards.length > 0 || personal.studied) && <label>
        <input type="checkbox" checked={personal.studied} disabled={loading}
          onChange={(event) => toggle(id, event.currentTarget.checked)}/>
        {text.mark}
      </label>}
      {personal.visited && <span>{text.visitedOne}</span>}
      {personal.evidenced && <span>{text.evidenceOne}</span>}
    </div>}
  </li>;
}

function ScopeSections({scopes, location, sources, close, progress}: SectionsProps) {
  const text = useNavigationText().standards;
  const number = new Intl.NumberFormat(location.locale);
  const count = (current: number, total: number) => `${number.format(current)} ${text.of} ${number.format(total)}`;
  return <>
    {!scopes.length && <p role="status">{text.emptyLevel}</p>}
    {scopes.map((scope) => {
      const personal = progress && coverageProgress(scope.requirements, location, progress.visited, progress.marks, progress.events);
      const {denominator, audit} = scope;
      return <section key={scope.skill} className="idiom-coverage-scope">
        <h3>{text.skills[scope.skill]}</h3>
        {denominator === undefined ? <p>{text.indeterminate}</p> :
          <p><strong>{text.coverage}</strong> · {count(scope.mapped, denominator)} {text.units[scope.unit][denominator === 1 ? 0 : 1]}</p>}
        {audit && <p>{text.audit} · <Reference source={sources.get(audit.sourceId)} locator={audit.locator}/></p>}
        {personal && (scope.mapped ? <dl className="idiom-coverage-counts">
          <div><dt>{text.visited}</dt><dd>{count(personal.counts.visited, scope.mapped)}</dd></div>
          <div><dt>{text.studied}</dt><dd>{count(personal.counts.studied, scope.mapped)}</dd></div>
          <div><dt>{text.evidenced}</dt><dd>{personal.counts.evaluable
            ? count(personal.counts.evidenced, personal.counts.evaluable) : text.noScopeEvidence}</dd></div>
        </dl> : <p>{text.noMapped}</p>)}
        <ul className="idiom-coverage-list">
          {scope.requirements.map((requirement) => <RequirementRow key={requirement.id} requirement={requirement}
            source={sources.get(requirement.sourceId)} close={close}
            personal={personal?.rows.get(requirement.id)} toggle={progress?.toggle} loading={progress?.loading}/>)}
        </ul>
      </section>;
    })}
  </>;
}

function PersonalSections(props: SectionsProps) {
  const text = useNavigationText();
  const {entries} = useLibrary();
  const {data: {events}} = useReviews();
  const {marks, status, change} = useStudy();
  return <>
    <p>{text.standards.progressHelp}</p>
    {status === 'memory' && <p role="status">{text.memory}</p>}
    <ScopeSections {...props} progress={{
      visited: new Set(entries.filter(({visitedAt}) => visitedAt > 0).map(({key}) => key)),
      marks: new Set(marks),
      events,
      loading: status === 'loading',
      toggle: (requirementId, studied) => {void change({identity: {...props.location, requirementId}, studied});},
    }}/>
  </>;
}

function EditionView({edition, languageId, locale, showProgress, close}: {
  edition: CoverageEdition; languageId: string; locale: string; showProgress: boolean; close: () => void;
}) {
  const text = useNavigationText().standards;
  const [level, setLevel] = useState(edition.levels[0]);
  const sources = new Map(edition.sources.map((source) => [source.id, source]));
  const sections = {
    scopes: edition.scopes.filter((scope) => scope.level === level),
    location: {languageId, standardId: edition.id, edition: edition.edition, locale},
    sources,
    close,
  };
  return <>
    <p>{text.authority} · {edition.authority}
      {edition.effectiveFrom && <> · {text.effective} <time dateTime={edition.effectiveFrom}>
        {new Intl.DateTimeFormat(locale, {dateStyle: 'long', timeZone: 'UTC'}).format(new Date(edition.effectiveFrom))}
      </time></>}</p>
    <details>
      <summary>{text.sources}</summary>
      <ul>{edition.sources.map(({id, title, url}) => <li key={id}><a href={url}>{title}</a></li>)}</ul>
    </details>
    <label className="idiom-coverage-field">{text.level}<select value={level} onChange={(event) => setLevel(event.currentTarget.value)}>
      {edition.levels.map((value) => <option key={value} value={value}>{value}</option>)}
    </select></label>
    {showProgress ? <PersonalSections {...sections}/> : <ScopeSections {...sections}/>}
    {edition.correspondences.length > 0 && <details>
      <summary>{text.correspondences}</summary>
      <ul>{edition.correspondences.map(({fromEdition, fromRequirement, toRequirement, relation, sourceId, locator}) =>
        <li key={`${fromEdition}/${fromRequirement}/${toRequirement}`}>
          {fromEdition} · {fromRequirement} → {edition.edition} · {toRequirement}
          <br/>{relation === 'equivalent' ? text.equivalent : text.partialCorrespondence} · <Reference source={sources.get(sourceId)} locator={locator}/>
        </li>)}</ul>
    </details>}
    {edition.practiceSourceIds?.length ? <section className="idiom-coverage-external">
      <h3>{text.external}</h3><ul>{edition.practiceSourceIds.flatMap((id) => {
        const source = sources.get(id);
        return source ? [<li key={id}><a href={source.url}>{source.title}</a></li>] : [];
      })}</ul>
    </section> : null}
  </>;
}

function EditionSelection({items, languageId, locale, close}: {
  items: CoverageEdition[]; languageId: string; locale: string; close: () => void;
}) {
  const text = useNavigationText().standards;
  const [selected, select] = useState(() => editionKey(items[0]));
  const [showProgress, setShowProgress] = useState(false);
  const edition = items.find((item) => editionKey(item) === selected) ?? items[0];
  return <>
    <p>{text.disclaimer}</p>
    <label className="idiom-coverage-field">{text.edition}<select value={selected} onChange={(event) => select(event.currentTarget.value)}>
      {items.map((item) => <option key={editionKey(item)} value={editionKey(item)}>{item.title} · {item.edition}</option>)}
    </select></label>
    <label className="idiom-coverage-toggle"><input type="checkbox" checked={showProgress}
      onChange={(event) => setShowProgress(event.currentTarget.checked)}/>{text.progress}</label>
    <EditionView key={selected} edition={edition} languageId={languageId} locale={locale} showProgress={showProgress} close={close}/>
  </>;
}

export default function CoveragePanel({languageId, path, close}: {languageId: string; path: string; close: () => void}) {
  const {standards: text, loading} = useNavigationText();
  const {state, retry} = useStaticCollection<CoverageEdition>(path);
  const locale = useNavigation().locale;
  if (!state) return <p role="status">{loading}</p>;
  if ('error' in state) return <>
    <p role="alert">{text.error}</p>
    <button type="button" className="idiom-button" onClick={retry}>{text.retry}</button>
  </>;
  return state.data.length ? <EditionSelection items={state.data} languageId={languageId} locale={locale} close={close}/> :
    <p role="status">{text.pending}</p>;
}
