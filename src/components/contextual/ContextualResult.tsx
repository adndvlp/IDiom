import {useHistory} from '@docusaurus/router';
import type {MouseEvent} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import type {ContextSeed, CorpusEntry} from '../../domain/contextual/types.mts';
import {useNavigation, useNavigationText} from '../navigation/navigation';
import AnnotatedExpression from '../reading/AnnotatedExpression';
import Icon from '../Icon';

export default function ContextualResult({entry, seed, onNavigate}: {entry: CorpusEntry; seed?: ContextSeed; onNavigate: () => void}) {
  const text = useNavigationText().contextual;
  const {locale} = useNavigation();
  const {i18n} = useDocusaurusContext();
  const history = useHistory();
  const number = new Intl.NumberFormat(locale);
  const {expression, localization, references, examples, alternatives} = entry;
  const active = examples.find((example) => example.cardKey === seed?.cardKey && example.id === seed?.exampleId);
  const related = active ? [active, ...examples.filter((example) => example !== active)] : examples;
  function navigate(event: MouseEvent<HTMLAnchorElement>, path: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    onNavigate();
    history.push(path);
  }
  if (!localization) return <div className="idiom-contextual-result">
    <p className="idiom-contextual-original" lang={expression.lang} dir={expression.direction}>{expression.text}</p>
    <p role="status">{text.noTranslation}</p>
    {alternatives.length > 0 && <ul aria-label={text.otherLocales} className="idiom-contextual-links">
      {alternatives.map(({locale: target, path}) => <li key={path}>
        <a href={path} hrefLang={target} lang={target}>{i18n.localeConfigs[target]?.label ?? target}</a>
      </li>)}
    </ul>}
  </div>;
  return <div className="idiom-contextual-result">
    <AnnotatedExpression expression={expression} localization={localization} lemmas={{}} continuous={false} showGlosses/>
    <ul className="idiom-contextual-links" aria-label={text.origin}>
      {references.map(({path, title, revision}) => <li key={path}>
        <a href={path} onClick={(event) => navigate(event, path)}>{title}</a>
        <small>{text.revision} {number.format(revision)}</small>
      </li>)}
    </ul>
    {examples.length > 0 && <details className="idiom-reading-disclosure">
      <summary>{text.examples}<Icon name="down" size={15}/></summary>
      <ul className="idiom-contextual-links">
        {related.map(({path, title, cardTitle, number: index}) => <li key={path}>
          <a href={path} onClick={(event) => navigate(event, path)}>{title ?? `${text.example} ${number.format(index)}`}</a>
          <small>{cardTitle}</small>
        </li>)}
      </ul>
    </details>}
  </div>;
}
