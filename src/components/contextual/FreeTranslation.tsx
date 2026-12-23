import {useId, useRef, useState} from 'react';
import type {RefObject} from 'react';
import {codePointCount, translationLimit} from '../../domain/translation/policy.mts';
import type {TranslationResult} from '../../services/translation/types.mts';
import {useNavigation, useNavigationText} from '../navigation/navigation';
import TranslationSpeech from './TranslationSpeech';
import {useFreeTranslation} from './useFreeTranslation';
import Icon from '../Icon';

const initialLanguages = ['es', 'en', 'zh-Hans', 'fr', 'ru', 'de'];

export default function FreeTranslation({active, studied, composing}: {
  active: boolean; studied: string; composing: RefObject<boolean>;
}) {
  const {locale, translationReleases} = useNavigation();
  const text = useNavigationText().freeTranslation;
  const id = useId();
  const requestCount = useRef(0);
  const [draft, setDraft] = useState('');
  const [revision, setRevision] = useState(0);
  const context = `${locale}/${studied}`;
  const [selection, setSelection] = useState({context, source: locale, target: studied === locale ? '' : studied});
  if (selection.context !== context) {
    setSelection({context, source: locale, target: studied === locale ? '' : studied});
    setRevision(revision + 1);
  }
  const {source, target} = selection;
  const [output, setOutput] = useState<{result: TranslationResult; revision: number; context: string}>();
  const [copy, setCopy] = useState<{requestId: string; success: boolean}>();
  const translation = useFreeTranslation(active, translationReleases, source, target);
  const count = codePointCount(draft);
  const overLimit = count > translationLimit;
  const stale = output && (output.revision !== revision || output.context !== context ||
    output.result.source !== source || output.result.target !== target);
  const languages = Array.from(new Set([
    ...initialLanguages, locale, studied, ...translationReleases.flatMap(({source, target}) => [source, target]),
  ])).filter(Boolean);
  const names = typeof Intl.DisplayNames === 'function' ? new Intl.DisplayNames([locale], {type: 'language'}) : undefined;
  const languageName = (tag: string) => names?.of(tag) ?? tag;
  // Language names vary between browsers. A mismatch would make React rebuild the whole page, so it keeps the served name.
  const languageOptions = <><option value="">{text.select}</option>
    {languages.map((tag) => <option value={tag} key={tag} suppressHydrationWarning>{languageName(tag)}</option>)}
  </>;

  function changeDirection(source: string, target: string) {
    translation.cancel();
    setSelection({context, source, target});
    setRevision((value) => value + 1);
  }

  function submit() {
    if (composing.current || !translation.prepared || !draft.trim() || overLimit) return;
    const requestId = `${id}-${++requestCount.current}`;
    void translation.translate({requestId, source, target, text: draft}, (result) => {
      setCopy(undefined);
      setOutput({result, revision, context});
    });
  }

  async function copyResult(result: TranslationResult) {
    try {
      await navigator.clipboard.writeText(result.text);
      setCopy({requestId: result.requestId, success: true});
    } catch {
      setCopy({requestId: result.requestId, success: false});
    }
  }

  return <>
    <form className="idiom-contextual-form" onSubmit={(event) => {event.preventDefault(); submit();}}>
      <div className="idiom-contextual-fields idiom-translation-direction">
        <label>{text.source}<select value={source} onChange={(event) => changeDirection(event.currentTarget.value, target)}>
          {languageOptions}
        </select></label>
        <button className="idiom-icon-button" type="button" disabled={!source || !target || source === target}
          aria-label={text.swap} title={text.swap} onClick={() => changeDirection(target, source)}><Icon name="swap"/></button>
        <label>{text.target}<select value={target} onChange={(event) => changeDirection(source, event.currentTarget.value)}>
          {languageOptions}
        </select></label>
      </div>
      <label>{text.draft}<textarea rows={5} value={draft} lang={source || undefined} dir="auto"
        aria-invalid={overLimit || undefined} aria-describedby={`${id}-limit`}
        onChange={(event) => {
          translation.cancel(true);
          setDraft(event.currentTarget.value);
          setRevision((value) => value + 1);
        }} onCompositionStart={() => {composing.current = true;}} onCompositionEnd={() => {composing.current = false;}}/></label>
      <p id={`${id}-limit`}>{count} / {translationLimit} {overLimit ? text.tooLong : text.limit}</p>
      <p role="status">{text.status[translation.status]}</p>
      <div className="idiom-free-actions">
        <button type="submit" className="idiom-button"
          disabled={!translation.prepared || translation.busy || !draft.trim() || overLimit}>{text.translate}</button>
        {translation.busy && <button type="button" className="idiom-button" onClick={() => translation.cancel()}>{text.cancel}</button>}
        <button type="button" className="idiom-button" disabled={!draft && !output} onClick={() => {
          translation.clear();
          setDraft('');
          setOutput(undefined);
          setCopy(undefined);
        }}>{text.clear}</button>
      </div>
    </form>
    {translation.progress !== undefined && <progress max={1} value={translation.progress} aria-label={text.status.preparing}/>}
    {translation.canPrepare && !translation.busy && <>
      <p>{text.download}</p>
      <button type="button" className="idiom-button" onClick={() => void translation.prepare()}>{text.prepare}</button>
    </>}
    {translation.canRetryCheck &&
      <button type="button" className="idiom-button" onClick={translation.retryCheck}>{text.retry}</button>}
    {output && <section className="idiom-contextual-result">
      <h3>{text.machine}</h3>
      <p>{text.engine} · {output.result.provider.version} · {languageName(output.result.source)} → {languageName(output.result.target)}
        {output.result.pivot && <> · {text.pivot} {languageName(output.result.pivot)}</>}</p>
      <p>{text.warning}</p>
      {stale && <p role="status">{text.stale}</p>}
      <p className="idiom-free-output" lang={output.result.target} dir="auto">{output.result.text}</p>
      <div className="idiom-free-actions">
        <button type="button" className="idiom-button" disabled={stale} onClick={() => void copyResult(output.result)}>{text.copy}</button>
        {active && !stale && <TranslationSpeech key={output.result.requestId} target={output.result.target} output={output.result.text}/>}
      </div>
      {!stale && copy?.requestId === output.result.requestId && <p role="status">{copy.success ? text.copied : text.copyError}</p>}
    </section>}
  </>;
}
