import Link from '@docusaurus/Link';
import useIsBrowser from '@docusaurus/useIsBrowser';
import type {LanguageLink, NavigationIndex} from '../../domain/navigation/types.mts';
import Icon from '../Icon';
import {useNavigation, useNavigationText} from '../navigation/navigation';
import {Modal, useModal} from '../navigation/Modal';
import zh from '../../artwork/zh.webp';
import zhSmall from '../../artwork/zh-small.webp';
import fr from '../../artwork/fr.webp';
import frSmall from '../../artwork/fr-small.webp';
import ru from '../../artwork/ru.webp';
import ruSmall from '../../artwork/ru-small.webp';
import de from '../../artwork/de.webp';
import deSmall from '../../artwork/de-small.webp';

type Planned = NavigationIndex['planned'][number];
type Language = LanguageLink | Planned;

// Display metadata only. The manifest controls membership, order and links.
const covers = {
  'zh-hans': {scene: 'zh', tag: 'zh-Hans', native: '简体中文', script: 'Hans'},
  fr: {scene: 'fr', tag: 'fr', native: 'Français', script: 'Latn'},
  ru: {scene: 'ru', tag: 'ru', native: 'Русский', script: 'Cyrl'},
  de: {scene: 'de', tag: 'de', native: 'Deutsch', script: 'Latn'},
} as const;

const scenes = {
  zh: [zh, zhSmall], fr: [fr, frSmall], ru: [ru, ruSmall], de: [de, deSmall],
};

function cover(language: Language) {
  const code = ('tag' in language ? language.tag : language.id).toLowerCase();
  return Object.hasOwn(covers, code) ? covers[code as keyof typeof covers] : undefined;
}

export function LanguageArt({language}: {language: Language}) {
  const scene = cover(language)?.scene;
  if (!scene) return <span className="idiom-landscape" data-scene="atlas" aria-hidden="true"/>;
  const [full, small] = scenes[scene];
  return <picture className="idiom-landscape" data-scene={scene} aria-hidden="true">
    <source media="(max-width: 540px)" srcSet={small}/>
    <img alt="" src={full} loading="lazy" decoding="async" fetchPriority="low"/>
  </picture>;
}

export function matchesName(language: Language, value: string, names?: Intl.DisplayNames) {
  const normalize = (name: string) => name.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  const term = normalize(value.trim());
  if (!term) return true;
  const details = cover(language);
  const localized = details && names?.of(details.tag);
  return [language.label, language.id, details?.native, localized].some((name) => name && normalize(name).includes(term));
}

export function EntryCount({count}: {count: number}) {
  const text = useNavigationText().interface;
  const {locale} = useNavigation();
  const single = new Intl.PluralRules(locale).select(count) === 'one';
  return <span>{new Intl.NumberFormat(locale).format(count)} {single ? text.oneEntry : text.manyEntries}</span>;
}

function PendingTile({language}: {language: Planned}) {
  const {dialog, show, open, afterClose} = useModal();
  const interactive = useIsBrowser();
  const text = useNavigationText();
  const details = cover(language);
  return <>
    <button type="button" className="idiom-tile" disabled={!interactive} onClick={(event) => show(event.currentTarget)}
      aria-haspopup="dialog" aria-label={`${language.label} · ${text.planned}`}>
      <LanguageArt language={language}/>
      <span className="idiom-tile-label">
        <strong>{language.label}</strong>
        {details && <bdi lang={details.tag}>{details.native}</bdi>}
      </span>
      <Icon name="right" size={19}/>
    </button>
    <Modal dialog={dialog} title={language.label} className="idiom-preview" onClose={afterClose}>
      {open && <>
        <LanguageArt language={language}/>
        <p className="idiom-preparing"><Icon name="clock" size={16}/>{text.planned}</p>
        <p>{text.interface.preparing}</p>
        {details && <dl>
          <div><dt>{text.interface.native}</dt><dd><bdi lang={details.tag}>{details.native}</bdi></dd></div>
          <div><dt>{text.interface.script}</dt><dd>{text.interface.scripts[details.script]}</dd></div>
          <div><dt>{text.interface.code}</dt><dd>{details.tag}</dd></div>
        </dl>}
      </>}
    </Modal>
  </>;
}

export default function LanguageTile({language}: {language: Language}) {
  const {capabilities} = useNavigation();
  const text = useNavigationText();
  if (!('path' in language)) return <PendingTile language={language}/>;
  const {entries} = capabilities.languages[language.id];
  const details = cover(language);
  return <Link to={language.path} autoAddBaseUrl={false} className="idiom-tile">
    <LanguageArt language={language}/>
    <span className="idiom-tile-label">
      <strong>{language.label}</strong>
      <span>{details && <><bdi lang={details.tag}>{details.native}</bdi> · </>}
        {entries ? <EntryCount count={entries}/> : text.fallback}</span>
    </span>
    <Icon name="arrow"/>
  </Link>;
}
