import {useEffect, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import {day, itemId, scheduleReviews} from '../../learning/schedule.mts';
import type {ReviewState} from '../../learning/schedule.mts';
import type {AgendaItem, ReviewIdentity} from '../../learning/types.mts';
import {validateReviewData} from '../../storage/review-data.mts';
import {useNavigation, useNavigationText} from '../navigation/navigation';
import PracticeLoad from './PracticeLoad';
import ReviewToggle from './ReviewToggle';
import {useStaticCollection} from '../navigation/useStaticCollection';
import {useReviews} from './useReviews';

export default function ReviewAgenda({path, languageId, language, onNavigate}: {
  path?: string; languageId: string; language: string; onNavigate: () => void;
}) {
  const {locale} = useNavigation();
  const {practice: text, cancel} = useNavigationText();
  const {state, retry} = useStaticCollection<AgendaItem>(path);
  const store = useReviews();
  const {data, status, change} = store;
  const [now, setNow] = useState(Date.now);
  const [omitted, setOmitted] = useState<string[]>([]);
  const [confirm, setConfirm] = useState(false);
  const [message, setMessage] = useState<'imported' | 'importError' | 'saveError'>();
  const importer = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 5_000);
    return () => window.clearInterval(timer);
  }, []);

  const items = state && 'data' in state ? state.data : [];
  const index = new Map(items.map((item) => [itemId(item), item]));
  const relevant = ({cardId, locale: explanation}: ReviewIdentity) =>
    cardId.startsWith(`${languageId}/`) && explanation === locale;
  const queue = scheduleReviews(items, data.events.filter(relevant), data.deferrals.filter(relevant))
    .filter((item) => !omitted.includes(item.itemId));
  const hasHistory = data.events.some(relevant) || data.deferrals.some(relevant);
  const format = new Intl.DateTimeFormat(locale, {dateStyle: 'medium', timeStyle: 'short'});

  async function postpone(review: ReviewState) {
    setMessage(undefined);
    const at = Date.now();
    try {
      await change({kind: 'defer', deferral: {...review, at, dueAt: Math.max(review.dueAt, at) + day}});
      setNow(at);
    } catch {
      setMessage('saveError');
    }
  }

  async function importHistory(file?: File) {
    if (!file) return;
    setMessage(undefined);
    try {
      if (file.size > 2_000_000) throw new Error('Review file too large');
      await change({kind: 'import', data: validateReviewData(JSON.parse(await file.text()))});
      setOmitted([]);
      setMessage('imported');
    } catch {
      setMessage('importError');
    }
  }

  function exportHistory() {
    const file = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(file);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'idiom-review.json';
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function reset() {
    try {
      await change({kind: 'reset', languageId, locale});
      setOmitted([]);
      setMessage(undefined);
      setConfirm(false);
    } catch {
      setMessage('saveError');
    }
  }

  return <div className="idiom-practice-agenda">
    <h3>{language}</h3>
    <ReviewToggle store={store}/>
    {!state || 'error' in state ? <PracticeLoad error={Boolean(state)} retry={retry}/> :
      status !== 'loading' && (queue.length > 0 ? <ul className="idiom-review-list">
        {queue.map((review) => {
          const item = index.get(review.itemId)!;
          const time = new Date(review.dueAt);
          return <li key={review.itemId}>
            <Link to={`${item.path}#practice-${item.exerciseId}`} autoAddBaseUrl={false} onClick={onNavigate}>{item.title}</Link>
            <div>{text.kinds[item.kind]} · {review.dueAt <= now ? text.due : text.upcoming} · <time dateTime={time.toISOString()}>
              {format.format(time)}
            </time></div>
            <div className="idiom-practice-actions">
              <button type="button" className="idiom-button" disabled={!data.enabled} onClick={() => void postpone(review)}>{text.postpone}</button>
              <button type="button" className="idiom-button" onClick={() => setOmitted((current) => [...current, review.itemId])}>{text.omit}</button>
            </div>
          </li>;
        })}
      </ul> : <p role="status">{text.noReviews}</p>)}
    {message && <p role={message === 'imported' ? 'status' : 'alert'}>{text[message]}</p>}
    <div className="idiom-practice-actions">
      <input type="file" accept=".json,application/json" aria-label={text.import} hidden ref={importer} onChange={(event) => {
        const file = event.currentTarget.files?.[0];
        event.currentTarget.value = '';
        void importHistory(file);
      }}/>
      <button type="button" className="idiom-button" disabled={status === 'loading'} onClick={exportHistory}>{text.export}</button>
      <button type="button" className="idiom-button" disabled={status === 'loading'} onClick={() => importer.current?.click()}>{text.import}</button>
      {hasHistory && !confirm && <button type="button" className="idiom-button" onClick={() => setConfirm(true)}>{text.reset}</button>}
    </div>
    {confirm && <div className="idiom-practice-confirm" role="group" aria-label={text.resetConfirm}>
      <p>{text.resetConfirm}</p>
      <div className="idiom-practice-actions">
        <button type="button" className="idiom-button" onClick={() => setConfirm(false)}>{cancel}</button>
        <button type="button" className="idiom-button" onClick={() => void reset()}>{text.reset}</button>
      </div>
    </div>}
  </div>;
}
