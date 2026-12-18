import {lazy, Suspense} from 'react';
import {useNavigation, useNavigationText} from '../navigation/navigation';
import Icon from '../Icon';
import {Modal, useModal} from '../navigation/Modal';

const CoveragePanel = lazy(() => import('./CoveragePanel'));

export default function CoverageTrigger({languageId, hasStandards}: {languageId: string; hasStandards: boolean}) {
  const {assets} = useNavigation();
  const {standards: text, loading} = useNavigationText();
  const {dialog, open, show, close, afterClose} = useModal();
  return <>
    <button type="button" className="idiom-button" aria-haspopup="dialog" onClick={(event) => show(event.currentTarget)}>
      <Icon name="bars" size={18}/>{text.title}
    </button>
    <Modal dialog={dialog} className="idiom-coverage" title={text.title} onClose={afterClose}>
      {open && (hasStandards ? <Suspense fallback={<p role="status">{loading}</p>}>
        <CoveragePanel languageId={languageId} path={`${assets}standards/${languageId}.json`} close={close}/>
      </Suspense> : <p role="status">{text.pending}</p>)}
    </Modal>
  </>;
}
