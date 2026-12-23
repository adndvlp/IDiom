import {useId} from 'react';
import type {ReadingContent} from '../../domain/reading/types.mts';
import {useNavigationText} from '../navigation/navigation';
import {AudioPlaybackProvider, AudioSettings} from './ExpressionAudio';
import ExpressionBlock from './ExpressionBlock';
import ReadingMarkdown from './ReadingMarkdown';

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

/** Kinds whose blocks need a sentence of explanation to be understood (ADR 0016). */
export const isExplained = ({cardKind}: Pick<ReadingContent, 'cardKind'>) => ['rule', 'sound', 'script'].includes(cardKind);

/** The card's expressions, then those its examples add, each shown once as a centred block (ADR 0015). */
export function blockExpressionIds(content: Pick<ReadingContent, 'expressionIds' | 'examples'>): string[] {
  return Array.from(new Set([...content.expressionIds, ...content.examples.flatMap(({expressionIds}) => expressionIds)]));
}

export default function CardReading({content, lang}: {content: ReadingContent; lang: string}) {
  const ids = blockExpressionIds(content);
  const lines = content.lines ?? ids.map((expressionId) => ({expressionId, speaker: undefined}));
  return <AudioPlaybackProvider profile={content.audioProfile}>
    {isExplained(content) && <div className="idiom-definition">
      <ReadingMarkdown nodes={content.definition} references={content.references} lang={lang}/>
    </div>}
    <div className="idiom-blocks" data-kind={content.cardKind}>
      {lines.map(({expressionId: id, speaker}, index) => <ExpressionBlock key={index} speaker={speaker}
        anchor={lines.findIndex((line) => line.expressionId === id) === index ? expressionAnchor(id) : undefined}
        expression={content.expressions[id]} localization={content.expressionLocalizations[id]}/>)}
    </div>
    {content.paradigm && <ParadigmTable paradigm={content.paradigm} expressions={content.expressions}/>}
    <AudioSettings expressions={ids.map((id) => content.expressions[id])}/>
  </AudioPlaybackProvider>;
}
