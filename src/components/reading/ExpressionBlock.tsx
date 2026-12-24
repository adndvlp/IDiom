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
  // The stylesheet lays out one reading and at most one gloss lane; only other shapes and later columns carry a style.
  const usual = rows.readings === 1 && rows.glosses <= 1;
  const template = usual ? undefined : {'--rows': ['var(--original-row)', ...Array<string>(rows.readings).fill('var(--reading-row)'),
    ...Array<string>(rows.glosses).fill('var(--gloss-row)')].join(' ')} as CSSProperties;
  const place = (layer: string, row: number, column: number, span: number): CSSProperties | undefined => {
    const gridRow = row === ({original: 0, reading: 1} as Record<string, number>)[layer] || (usual && layer === 'gloss') ? undefined : row + 1;
    const gridColumn = span > 1 ? `${column + 1} / span ${span}` : column ? column + 1 : undefined;
    return gridRow || gridColumn ? {gridRow, gridColumn} : undefined;
  };
  return <section className="idiom-block" id={anchor}>
    {speaker && <p className="idiom-block-speaker">{speaker}</p>}
    {translated && <p className="idiom-block-translation" lang={localization.locale} dir="auto">{localization.naturalTranslation}</p>}
    <div className="idiom-block-align" dir={expression.direction} data-glossed={!rows.glosses ? false : undefined} style={template}>
      {groups.map(({start, cells}) => <span key={start} className="idiom-block-group">
        {cells.map(({layer, row, column, span, text, tone, kind}) => <span key={`${layer}-${row}-${column}`}
          data-layer={layer} data-tone={tone} data-kind={kind}
          lang={layer === 'original' ? expression.lang : layer === 'gloss' ? localization.locale : undefined}
          dir={layer === 'original' ? expression.direction : layer === 'gloss' ? 'auto' : undefined}
          style={place(layer, row, column - start, span)}>{text}</span>)}
      </span>)}
    </div>
    {reading && <p className="idiom-block-reading" lang={expression.lang}>{reading}</p>}
    <ExpressionAudio expression={expression}/>
  </section>;
}
