import Link from '@docusaurus/Link';
import Icon from '../../../components/Icon';
import {useNavigation, useNavigationText} from '../../../components/navigation/navigation';

export default function NotFoundContent() {
  const {home} = useNavigation();
  const text = useNavigationText();
  return <main className="idiom-hero idiom-missing">
    <span className="idiom-error-number">404</span>
    <h1>{text.interface.missing}</h1>
    <p>{text.interface.missingHelp}</p>
    <Link to={home} autoAddBaseUrl={false} className="idiom-button">
      <Icon name="compass"/>{text.interface.catalog}
    </Link>
  </main>;
}
