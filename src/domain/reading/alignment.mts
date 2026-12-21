import type {Expression, ExpressionLocalization, Id} from '../content/types.mts';

/** Number of column colours in the stylesheet; tones cycle through them. */
export const alignmentTones = 7;

export interface AlignedCell {
  layer: 'original' | 'reading' | 'gloss';
  /** 0 is the original; then one row per reading lane and one per gloss lane. */
  row: number;
  column: number;
  span: number;
  text: string;
  /** Shared by every cell of the same unit; absent for punctuation and mixed spans. */
  tone?: number;
  kind?: ExpressionLocalization['glosses'][number]['kind'];
}

export interface ExpressionAlignment {
  rows: {readings: number; glosses: number};
  /** Runs of columns joined by spanning cells or trailing punctuation; each run wraps as a whole. Cells are column-major. */
  groups: {start: number; end: number; cells: AlignedCell[]}[];
  /** Whole-expression reading, only when no reading is tied to segments. */
  reading?: string;
}

type Item = {ids: readonly Id[]; text: string; kind?: AlignedCell['kind']};

/** Opening marks join the following word; any other punctuation joins the preceding one. */
const opening = /^\s*[¿¡«‹„“‘"'(\[{《〈「『【（［]/u;

const plain = (text: string) => text.normalize('NFC').toLocaleLowerCase().replace(/[\p{P}\s]+/gu, ' ').trim();

export function alignExpression(expression: Pick<Expression, 'segments' | 'readings'>,
  glosses: ExpressionLocalization['glosses'], translation?: string): ExpressionAlignment {
  const visible = expression.segments.filter(({kind}) => kind !== 'space');
  const columns = new Map(visible.map(({id}, index) => [id, index]));
  const parent = new Map(visible.filter(({kind}) => kind !== 'punctuation').map(({id}) => [id, id]));
  const root = (id: Id): Id => {
    while (parent.get(id) !== id) id = parent.get(id)!;
    return id;
  };
  const glossed = glosses.filter(({kind, segmentIds}) => kind !== 'implicit' && segmentIds.some((id) => columns.has(id)));
  // A lone gloss that only repeats the translation adds nothing.
  const shown = glossed.length === 1 && translation !== undefined && plain(glossed[0].text) === plain(translation) ? [] : glossed;
  for (const {segmentIds} of shown) {
    const [first, ...rest] = segmentIds.filter((id) => parent.has(id));
    for (const id of rest) parent.set(root(id), root(first));
  }
  const tones = new Map<Id, number>();
  for (const id of parent.keys()) if (!tones.has(root(id))) tones.set(root(id), tones.size % alignmentTones);
  const tone = (ids: readonly Id[]) => {
    const roots = new Set(ids.filter((id) => parent.has(id)).map(root));
    return roots.size === 1 ? tones.get(roots.values().next().value!) : undefined;
  };

  function lanes(items: Item[], layer: AlignedCell['layer']) {
    const taken: Set<number>[] = [];
    const cells: (Omit<AlignedCell, 'row'> & {lane: number})[] = [];
    for (const {ids, text, kind} of items) {
      const positions = ids.flatMap((id) => columns.has(id) ? [columns.get(id)!] : []).sort((a, b) => a - b);
      if (!positions.length) continue;
      const column = positions[0];
      const span = positions.every((position, index) => position === column + index) ? positions.length : 1;
      const range = Array.from({length: span}, (_, index) => column + index);
      let lane = taken.findIndex((used) => range.every((position) => !used.has(position)));
      if (lane < 0) lane = taken.push(new Set()) - 1;
      for (const position of range) taken[lane].add(position);
      cells.push({layer, column, span, text, tone: tone(ids), lane, ...(kind && {kind})});
    }
    return {cells, count: taken.length};
  }

  const segmentReadings = expression.readings.filter(({segmentIds}) => segmentIds?.length);
  const readings = lanes(segmentReadings.map(({segmentIds, value}) => ({ids: segmentIds!, text: value})), 'reading');
  const glossLanes = lanes(shown.map(({segmentIds, text, kind}) => ({ids: segmentIds, text, kind})), 'gloss');
  const cells: AlignedCell[] = [
    ...visible.map(({id, text}, column) => ({layer: 'original' as const, row: 0, column, span: 1, text, tone: tone([id])})),
    ...readings.cells.map(({lane, ...cell}) => ({...cell, row: 1 + lane})),
    ...glossLanes.cells.map(({lane, ...cell}) => ({...cell, row: 1 + readings.count + lane})),
  ].map((cell) => cell.tone === undefined ? (({tone: _, ...rest}) => rest)(cell) : cell);

  // Spanning cells join their columns, and punctuation stays with its word so no line starts with a closing mark.
  const joined = new Set([...cells.flatMap(({column, span}) => Array.from({length: span - 1}, (_, index) => column + index)),
    ...visible.flatMap(({kind, text}, column) => kind !== 'punctuation' ? [] : opening.test(text) ?
      (column < visible.length - 1 ? [column] : []) : (column > 0 ? [column - 1] : []))]);
  const groups: ExpressionAlignment['groups'] = [];
  for (let start = 0; start < visible.length;) {
    let end = start + 1;
    while (joined.has(end - 1)) end++;
    groups.push({start, end, cells: cells.filter(({column}) => column >= start && column < end)
      .sort((a, b) => a.column - b.column || a.row - b.row)});
    start = end;
  }
  return {rows: {readings: readings.count, glosses: glossLanes.count}, groups,
    reading: segmentReadings.length ? undefined : expression.readings[0]?.value};
}
