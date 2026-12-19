import {useEffect, useRef} from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Icon from '../../../components/Icon';
import {SearchButton} from '../../../components/navigation/SearchDialog';
import LibraryDialog from '../../../components/navigation/LibraryDialog';
import ThemeButton from '../../../components/navigation/ThemeButton';
import LocaleSelector from '../../../components/localization/LocaleSelector';
import ContextualButton from '../../../components/contextual/ContextualButton';
import {disclosureEvents} from '../../../components/navigation/disclosure';
import {useNavigation, useNavigationText} from '../../../components/navigation/navigation';

function Languages() {
  const {languages} = useNavigation();
  const text = useNavigationText();
  const {pathname} = useLocation();
  if (!languages.length) return null;
  return <>
    {languages.slice(0, 3).map(({id, label, path}) => <Link key={id} to={path} autoAddBaseUrl={false}
      aria-current={pathname.startsWith(path) ? 'true' : undefined} className="idiom-language-direct">{label}</Link>)}
    <details key={pathname} {...disclosureEvents}
      className={'idiom-menu idiom-language-overflow' + (languages.length <= 3 ? ' idiom-compact-overflow' : '')}>
      <summary><span className="idiom-menu-label">{text.languages}</span><Icon name="down" size={15}/></summary>
      <ul>
        {languages.map(({id, label, path}, index) => <li key={id} className={index < 3 ? 'idiom-overflow-primary' : undefined}>
          <Link to={path} autoAddBaseUrl={false} aria-current={pathname.startsWith(path) ? 'true' : undefined}
            onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}>{label}</Link>
        </li>)}
      </ul>
    </details>
  </>;
}

export default function NavbarContent() {
  const {home, languages} = useNavigation();
  const text = useNavigationText();
  const {pathname} = useLocation();
  const atHome = pathname === home;
  const mark = useBaseUrl('/idiom.svg');
  const navbar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function dismissMenus(event: PointerEvent) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      for (const menu of navbar.current?.querySelectorAll<HTMLDetailsElement>('.idiom-menu[open]') ?? []) {
        if (!menu.contains(target)) menu.open = false;
      }
    }
    document.addEventListener('pointerdown', dismissMenus);
    return () => document.removeEventListener('pointerdown', dismissMenus);
  }, []);
  return <div ref={navbar} className="idiom-navbar" data-catalog={languages.length > 0}>
    <div className="idiom-navbar-brand">
      <Link to={home} autoAddBaseUrl={false} className="idiom-logo">
        <img src={mark} width="38" height="38" alt=""/>IDiom
      </Link>
      <Languages/>
    </div>
    <div className="idiom-navbar-tools">
      <div className="idiom-main-actions">
        <Link to={home} autoAddBaseUrl={false} className="idiom-tool idiom-explore" aria-current={atHome ? 'page' : undefined}>
          <Icon name="compass"/>{text.interface.explore}
        </Link>
        <SearchButton/>
        <LibraryDialog/>
        <ContextualButton header/>
      </div>
      <div className="idiom-preferences">
        <LocaleSelector/>
        <ThemeButton/>
      </div>
    </div>
  </div>;
}
