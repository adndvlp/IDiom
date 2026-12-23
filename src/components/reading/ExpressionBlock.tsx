import type {CSSProperties} from 'react';
import {alignExpression} from '../../domain/reading/alignment.mts';
import type {ReadableExpression, ReadableLocalization} from '../../domain/reading/types.mts';
import {useNavigation} from '../navigation/navigation';
import ExpressionAudio from './ExpressionAudio';

/** One expression as a centred block: translation, then each segment as a column of original, reading and gloss. */
export default function ExpressionBlock({expression, localization, anchor, speaker}: {
  expression: ReadableExpression; localization: ReadableLocalization; anchor?: string; speaker?: string;
}) {
  const {locale} = useNavigation();
  const translated = new Intl.Locale(expression.lang).language !== new Intl.Locale(locale).language ||
    localization.naturalTranslation !== expression.text;
  const {rows, groups, reading} = alignExpression(expression, localization.glosses,
    translated ? localization.naturalTranslation : undefined);
  const template = {gridTemplateRows: ['var(--original-row)', ...Array<string>(rows.readings).fill('var(--reading-row)'),
    ...Array<string>(rows.glosses).fill('var(--gloss-row)')].join(' ')};
  return <section className="idiom-block" id={anchor}>
    {speaker && <p className="idiom-block-speaker">{speaker}</p>}
    {translated && <p className="idiom-block-translation" lang={localization.locale} dir="auto">{localization.naturalTranslation}</p>}
    <div className="idiom-block-align" dir={expression.direction}>
      {groups.map(({start, end, cells}) => <span key={start} className="idiom-block-group"
        style={{...template, gridTemplateColumns: `repeat(${end - start}, auto)`} as CSSProperties}>
        {cells.map(({layer, row, column, span, text, tone, kind}) => <span key={`${layer}-${row}-${column}`}
          data-layer={layer} data-tone={tone} data-kind={kind}
          lang={layer === 'original' ? expression.lang : layer === 'gloss' ? localization.locale : undefined}
          dir={layer === 'original' ? expression.direction : layer === 'gloss' ? 'auto' : undefined}
          style={{gridRow: row + 1, gridColumn: `${column - start + 1} / span ${span}`}}>{text}</span>)}
      </span>)}
    </div>
    {reading && <p className="idiom-block-reading" lang={expression.lang}>{reading}</p>}
    <ExpressionAudio expression={expression}/>
  </section>;
}
