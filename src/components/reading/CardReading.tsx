import {useContext, useEffect, useId, useState} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import type {ReadingContent} from '../../domain/reading/types.mts';
import {readPreferences, rememberGlosses} from '../../storage/preferences.mts';
import {useNavigationText} from '../navigation/navigation';
import ContextualButton, {ContextualEntry} from '../contextual/ContextualButton';
import AnnotatedExpression from './AnnotatedExpression';
import {AudioPlaybackProvider, AudioSpeed} from './ExpressionAudio';
import ReadingMarkdown from './ReadingMarkdown';
import Icon from '../Icon';

const expressionAnchor = (id: string) => `expression-${id}`;

function ParadigmTable({paradigm, expressions}: {paradigm: NonNullable<ReadingContent['paradigm']>; expressions: ReadingContent['expressions']}) {
  const text = useNavigationText();
  const id = useId();
  const {structure, labels} = paradigm;
  return <div className="idiom-paradigm" role="region" aria-labelledby={id} tabIndex={0}>
    <table>
      <caption id={id}>{labels.caption}</caption>
      <thead><tr>
        <th scope="col">{labels.rowHeading}</th>
        {structure.columnIds.map((column) => <th scope="col" key={column}>{labels.columns[column]}</th>)}
      </tr></thead>
      <tbody>{structure.rows.map(({id: row, cells}) => <tr key={row}>
        <th scope="row">{labels.rows[row]}</th>
        {cells.map((cell, index) => {
          const expression = cell === null ? undefined : expressions[cell];
          return <td key={structure.columnIds[index]}>{expression ? <a href={`#${expressionAnchor(expression.id)}`}>
            <bdi lang={expression.lang} dir={expression.direction}>{expression.text}</bdi>
          </a> : <span className="idiom-muted">{text.noForm}</span>}</td>;
        })}
      </tr>)}</tbody>
    </table>
  </div>;
}

export default function CardReading({content}: {content: ReadingContent}) {
  const text = useNavigationText();
  const entry = useContext(ContextualEntry);
  const {i18n: {locales}} = useDocusaurusContext();
  const [ready, setReady] = useState(false);
  const [showGlosses, setShowGlosses] = useState(true);
  const [continuous, setContinuous] = useState(false);
  useEffect(() => {
    setShowGlosses(readPreferences(locales).showGlosses ?? true);
    setReady(true);
  }, [locales]);

  const expressions = Object.values(content.expressions);
  const hasGlosses = Object.values(content.expressionLocalizations).some(({glosses}) => glosses.length > 0);
  const hasAnnotations = hasGlosses || expressions.some(({readings, segments}) => readings.length > 0 ||
    segments.some(({pos, lemmaId, features}) => pos || lemmaId || features)) ||
    Object.values(content.expressionLocalizations).some(({learnerReadings}) => learnerReadings?.length);
  const markdown = (nodes: ReadingContent['definition']) => <ReadingMarkdown nodes={nodes} references={content.references}/>;
  function annotated(id: string, anchor?: string, exampleId?: string) {
    const expression = content.expressions[id];
    return <AnnotatedExpression key={id} anchor={anchor} expression={expression}
      localization={content.expressionLocalizations[id]} lemmas={content.lemmas} continuous={continuous} showGlosses={showGlosses}
      contextAction={<ContextualButton expression={expression.text}
        seed={{languageId: expression.languageId, cardKey: entry?.cardKey, expressionId: id, exampleId}}/>}/>;
  }

  return <AudioPlaybackProvider profile={content.audioProfile}>
    <div className="idiom-definition">{markdown(content.definition)}</div>
    <div className="idiom-reading-options">
      {ready && hasAnnotations && <>
        {hasGlosses && <label><input type="checkbox" checked={showGlosses} disabled={continuous} onChange={(event) => {
          setShowGlosses(event.currentTarget.checked);
          rememberGlosses(event.currentTarget.checked, locales);
        }}/>{text.glosses}</label>}
        <label><input type="checkbox" checked={continuous} onChange={(event) => setContinuous(event.currentTarget.checked)}/>
          {text.continuousText}</label>
      </>}
      <AudioSpeed expressions={expressions}/>
    </div>
    {content.expressionIds.map((id) => annotated(id, expressionAnchor(id)))}
    {content.paradigm && <ParadigmTable paradigm={content.paradigm} expressions={content.expressions}/>}
    {content.examples.length > 0 && <section className="idiom-reading-section">
      <h2>{text.examples}</h2>
      {content.examples.map(({id, title, explanation, expressionIds, prerequisites}) => <article key={id} id={`example-${id}`} className="idiom-example">
        {title && <h3>{title}</h3>}
        {explanation && markdown(explanation)}
        {expressionIds.map((expressionId) => annotated(expressionId, undefined, id))}
        {prerequisites.length > 0 && <ul aria-label={text.prerequisites} className="idiom-prerequisites">
          {prerequisites.map(({key, path, title}) => <li key={key}><Link to={path} autoAddBaseUrl={false}>{title}</Link></li>)}
        </ul>}
      </article>)}
    </section>}
    {content.remember && <section className="idiom-reading-section idiom-remember">
      <h2><Icon name="note"/>{text.remember}</h2>{markdown(content.remember)}
    </section>}
    {content.notes.length > 0 && <section className="idiom-reading-section"><h2>{text.notes}</h2>
      {content.notes.map((note, index) => <div key={index}>{markdown(note)}</div>)}
    </section>}
    {content.sources.length > 0 && <section className="idiom-reading-section idiom-sources"><h2>{text.sources}</h2>
      <ul>{content.sources.map(({id, title, url, author, edition, license}) => <li key={id}>
        {url ? <a href={url}><bdi>{title}</bdi></a> : <bdi>{title}</bdi>}
        {[author, edition, license].filter(Boolean).map((detail, index) => <span key={index}> · <bdi>{detail}</bdi></span>)}
      </li>)}</ul>
    </section>}
  </AudioPlaybackProvider>;
}
