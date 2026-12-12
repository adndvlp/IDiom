import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import NavbarLogo from '@theme/Navbar/Logo';
import SearchDialog from '../../../components/navigation/SearchDialog';
import LibraryDialog from '../../../components/navigation/LibraryDialog';
import LocaleSelector from '../../../components/localization/LocaleSelector';
import ContextualButton from '../../../components/contextual/ContextualButton';
import {disclosureEvents} from '../../../components/navigation/disclosure';
import {useNavigation, useNavigationText} from '../../../components/navigation/navigation';

export default function NavbarContent() {
  const {languages} = useNavigation();
  const text = useNavigationText();
  const {pathname} = useLocation();
  return <div className="navbar__inner idiom-navbar">
    <div className="navbar__items idiom-navbar-brand">
      <NavbarLogo/>
      {languages.slice(0, 3).map(({id, label, path}) => <Link key={id} to={path} autoAddBaseUrl={false}
        aria-current={pathname.startsWith(path) ? 'true' : undefined} className="idiom-language-direct">{label}</Link>)}
      {languages.length > 0 && <details key={pathname} {...disclosureEvents}
        className={'idiom-language-overflow' + (languages.length <= 3 ? ' idiom-compact-overflow' : '')}>
        <summary>{text.languages}</summary>
        <ul>
          {languages.map(({id, label, path}, index) => <li key={id} className={index < 3 ? 'idiom-overflow-primary' : undefined}>
            <Link to={path} autoAddBaseUrl={false} aria-current={pathname.startsWith(path) ? 'true' : undefined}
              onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}>{label}</Link>
          </li>)}
        </ul>
      </details>}
    </div>
    <div className="navbar__items navbar__items--right idiom-navbar-tools">
      <SearchDialog/>
      <LibraryDialog/>
      <ContextualButton header/>
      <LocaleSelector/>
    </div>
  </div>;
}
