import {useNavigationText} from '../navigation/navigation';

export default function PracticeLoad({error, retry}: {error: boolean; retry: () => void}) {
  const {loading, practice: text} = useNavigationText();
  return error ? <>
    <p role="alert">{text.loadingError}</p>
    <button className="idiom-button" type="button" onClick={retry}>{text.retry}</button>
  </> : <p role="status">{loading}</p>;
}
