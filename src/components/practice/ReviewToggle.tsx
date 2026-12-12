import {useNavigationText} from '../navigation/navigation';
import type {useReviews} from './useReviews';

export default function ReviewToggle({store}: {store: ReturnType<typeof useReviews>}) {
  const {practice: text, loading} = useNavigationText();
  const {data, status, change} = store;
  if (status === 'loading') return <p role="status">{loading}</p>;
  const paused = !data.enabled && data.events.length > 0;
  return <div className="idiom-practice-settings">
    <button type="button" className="idiom-button" onClick={() => void change({kind: 'enable', enabled: !data.enabled})}>
      {data.enabled ? text.pause : paused ? text.resume : text.enable}
    </button>
    {!data.enabled && <span>{paused ? text.paused : text.optIn}</span>}
    {status === 'memory' && <span role="status">{text.memory}</span>}
  </div>;
}
