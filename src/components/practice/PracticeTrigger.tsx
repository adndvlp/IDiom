import {lazy, Suspense, useEffect, useRef} from 'react';
import {useHistory, useLocation} from '@docusaurus/router';
import type {CardKey} from '../../domain/content/types.mts';
import {Modal, useModal} from '../navigation/Modal';
import {useNavigation, useNavigationText} from '../navigation/navigation';
import Icon from '../Icon';

const PracticeSession = lazy(() => import('./PracticeSession'));
const ReviewAgenda = lazy(() => import('./ReviewAgenda'));
const exerciseHash = /^#practice-([a-z0-9]+(?:-[a-z0-9]+)*)$/;

type Props = {kind: 'exercise'; cardId: CardKey} | {kind: 'agenda'; languageId: string; language: string; hasExercises: boolean};

export default function PracticeTrigger(props: Props) {
  const {assets} = useNavigation();
  const {practice: text, loading} = useNavigationText();
  const {dialog, open, show, close, afterClose} = useModal();
  const history = useHistory();
  const location = useLocation();
  const composing = useRef(false);
  const selected = props.kind === 'exercise' ? exerciseHash.exec(location.hash)?.[1] : undefined;
  useEffect(() => {
    if (selected) show();
  }, [selected, show]);

  return <>
    <button type="button" className={props.kind === 'exercise' ? 'idiom-button idiom-primary' : 'idiom-button'}
      aria-haspopup="dialog" onClick={(event) => show(event.currentTarget)}>
      <Icon name={props.kind === 'exercise' ? 'practice' : 'clock'} size={18}/>
      {props.kind === 'exercise' ? text.open : text.agenda}
    </button>
    <Modal dialog={dialog} className="idiom-practice-dialog" composing={composing}
      title={props.kind === 'exercise' ? text.title : text.agenda} onClose={() => {
      composing.current = false;
      afterClose();
      if (selected && history.location.hash === location.hash) history.replace({...location, hash: ''});
    }}>
      {open && <Suspense fallback={<p role="status">{loading}</p>}>
        {props.kind === 'exercise'
          ? <PracticeSession path={`${assets}practice/${props.cardId}.json`} selected={selected} onFinish={close} composing={composing}/>
          : <ReviewAgenda path={props.hasExercises ? `${assets}review/${props.languageId}.json` : undefined} languageId={props.languageId}
            language={props.language} onNavigate={close}/>}
      </Suspense>}
    </Modal>
  </>;
}
