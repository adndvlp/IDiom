import OriginalSiteMetadata from '@theme-original/SiteMetadata';
import {useLocation} from '@docusaurus/router';
import {useNavigation} from '../../components/navigation/navigation';

export default function SiteMetadata() {
  const {pathname} = useLocation();
  const {home} = useNavigation();
  return pathname.startsWith(`${home}apuntes/`) ? null : <OriginalSiteMetadata/>;
}
