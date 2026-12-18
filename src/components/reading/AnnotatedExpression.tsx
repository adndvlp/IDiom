import {useId} from 'react';
import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {categoryLabels, segmentCategory, segmentRuns} from '../../domain/reading/annotations.mts';
import type {ReadableExpression, ReadableLocalization, ReadingContent} from '../../domain/reading/types.mts';
import {useNavigation, useNavigationText} from '../navigation/navigation';
import ExpressionAudio from './ExpressionAudio';
import Icon from '../Icon';

function QuotedSegments({expression, ids}: {expression: ReadableExpression; ids: readonly string[]}) {
  const runs = segmentRuns(expression.segments, ids);
  return <bdi lang={expression.lang} dir={expression.direction} className="idiom-quoted-segments">{runs.join(' … ')}</bdi>;
}

function Grammar({expression, lemmas}: {expression: ReadableExpression; lemmas: ReadingContent['lemmas']}) {
  const text = useNavigationText();
  const {locale} = useNavigation();
  const labels = locale === 'en' ? categoryLabels.en : categoryLabels.es;
  const entries = expression.segments.flatMap((segment) => {
    const category = segmentCategory(segment);
    const lemma = segment.lemmaId && lemmas[segment.lemmaId];
    const features = Object.entries(segment.features ?? {});
    return category || lemma || features.length ? [{segment, category, lemma, features}] : [];
  });
  if (!entries.length) return null;
  return <details className="idiom-reading-disclosure">
    <summary>{text.annotations}<Icon name="down" size={15}/></summary>
    <ul className="idiom-grammar-list">
      {entries.map(({segment, category, lemma, features}) => <li key={segment.id}>
        <bdi lang={expression.lang} dir={expression.direction} data-category={category}>{segment.text}</bdi>
        {category && <span>{labels[category]}</span>}
        {features.length > 0 && <dl>{features.map(([name, value]) => <div key={name}>
          <dt><bdi>{name}</bdi></dt><dd><bdi>{value}</bdi></dd>
        </div>)}</dl>}
        {lemma && <Link to={lemma.path} autoAddBaseUrl={false}>{text.lemma} · {lemma.title}</Link>}
      </li>)}
    </ul>
  </details>;
}

export default function AnnotatedExpression({expression, localization, lemmas, continuous, showGlosses, anchor, contextAction}: {
  expression: ReadableExpression; localization: ReadableLocalization; lemmas: ReadingContent['lemmas'];
  continuous: boolean; showGlosses: boolean; anchor?: string; contextAction?: ReactNode;
}) {
  const text = useNavigationText();
  const {locale} = useNavigation();
  const translationId = useId();
  const hasTranslation = new Intl.Locale(expression.lang).language !== new Intl.Locale(locale).language ||
    localization.naturalTranslation !== expression.text;
  return <div className="idiom-expression" id={anchor}>
    {expression.register && <span className="idiom-reading-system">{text.register[expression.register]}</span>}
    {!continuous && <div className="idiom-reading-aids">
      {expression.readings.length > 0 && <details className="idiom-reading-disclosure" open>
        <summary>{text.readings}<Icon name="down" size={15}/></summary>
        <ul className="idiom-reading-list">{expression.readings.map((reading, index) => <li key={index}>
          {reading.segmentIds && <QuotedSegments expression={expression} ids={reading.segmentIds}/>}
          <bdi className="idiom-reading-system">{reading.system}</bdi><bdi>{reading.value}</bdi>
        </li>)}</ul>
      </details>}
      {Boolean(localization.learnerReadings?.length) && <details className="idiom-reading-disclosure">
        <summary>{text.learnerReadings}<Icon name="down" size={15}/></summary>
        <ul className="idiom-reading-list">{localization.learnerReadings?.map((reading, index) => <li key={index}>
          {reading.segmentIds && <QuotedSegments expression={expression} ids={reading.segmentIds}/>}
          <bdi>{reading.text}</bdi>{reading.note && <span>{reading.note}</span>}
        </li>)}</ul>
      </details>}
    </div>}
    <div className="idiom-expression-core">
      <div className="idiom-originals">
        <p className="idiom-original-text" lang={expression.lang} dir={expression.direction}>{continuous ? expression.text :
          expression.segments.map((segment) => <span key={segment.id} data-category={segmentCategory(segment)}>{segment.text}</span>)}</p>
      </div>
      {hasTranslation && <div className="idiom-natural-translation" lang={localization.locale} dir="auto" aria-labelledby={translationId} role="group">
        <span id={translationId}>{text.translation}</span><p>{localization.naturalTranslation}</p>
      </div>}
    </div>
    {!continuous && showGlosses && localization.glosses.length > 0 && <ul className="idiom-gloss-list" aria-label={text.glosses}>
      {localization.glosses.map((gloss, index) => <li key={index}>
        {gloss.segmentIds.length > 0 ? <QuotedSegments expression={expression} ids={gloss.segmentIds}/> : <span>{text.implicitGloss}</span>}
        <bdi lang={localization.locale}>{gloss.text}</bdi>
      </li>)}
    </ul>}
    {!continuous && <Grammar expression={expression} lemmas={lemmas}/>}
    <div className="idiom-expression-actions">
      <ExpressionAudio expression={expression}/>
      {contextAction}
    </div>
  </div>;
}
