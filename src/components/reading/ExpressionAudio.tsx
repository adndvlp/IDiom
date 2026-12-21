import {createContext, useContext, useEffect, useId, useState} from 'react';
import type {ReactNode} from 'react';
import {useHistory} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {audioMimeTypes} from '../../domain/audio/assets.mts';
import {eligibleVoices} from '../../domain/audio/voices.mts';
import type {ReadableExpression, ReadingContent} from '../../domain/reading/types.mts';
import {playBrowserAudio} from '../../services/audio/browser.mts';
import {createPlaybackController} from '../../services/audio/playback.mts';
import type {PlaybackSource, PlaybackState, SpeechRate} from '../../services/audio/playback.mts';
import {readPreferences, rememberOnlineVoices, rememberSpeechRate, rememberSpeechVoice} from '../../storage/preferences.mts';
import {useNavigation, useNavigationText} from '../navigation/navigation';
import Icon from '../Icon';

interface AudioContextValue {
  state?: PlaybackState;
  capabilities?: {formats: Set<string>; voices: SpeechSynthesisVoice[]};
  profile: ReadingContent['audioProfile'];
  selected: Record<string, string>;
  choose: (lang: string, voice: string) => void;
  play: (id: string, sources: PlaybackSource[]) => void;
  rate: SpeechRate;
  changeRate: (rate: SpeechRate) => void;
  online: boolean;
  allowOnline: () => void;
}

const AudioContext = createContext<AudioContextValue | undefined>(undefined);

export function AudioPlaybackProvider({profile, children}: {profile: ReadingContent['audioProfile']; children: ReactNode}) {
  const {i18n: {locales}} = useDocusaurusContext();
  const history = useHistory();
  const [capabilities, setCapabilities] = useState<AudioContextValue['capabilities']>();
  const [rate, setRate] = useState<SpeechRate>(1);
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [online, setOnline] = useState(false);
  const [state, setState] = useState<PlaybackState>();
  const [controller] = useState(() => createPlaybackController(playBrowserAudio, setState));

  useEffect(() => {
    const preferences = readPreferences(locales);
    setRate(preferences.speechRate ?? 1);
    setSelected(preferences.speechVoices ?? {});
    setOnline(preferences.onlineVoices === true);
    const audio = document.createElement('audio');
    const formats = new Set(Object.entries(audioMimeTypes).filter(([, mime]) => audio.canPlayType(mime)).map(([extension]) => extension));
    const speech = typeof SpeechSynthesisUtterance === 'function' ? window.speechSynthesis : undefined;
    const refresh = () => {
      let voices: SpeechSynthesisVoice[] = [];
      try { voices = speech?.getVoices() ?? []; } catch { /* Synthesis is optional. */ }
      setCapabilities({formats, voices});
    };
    const path = history.location.pathname;
    const unlisten = history.listen((location) => {
      if (location.pathname !== path) controller.stop();
    });
    speech?.addEventListener('voiceschanged', refresh);
    window.addEventListener('pagehide', controller.stop);
    refresh();
    return () => {
      unlisten();
      speech?.removeEventListener('voiceschanged', refresh);
      window.removeEventListener('pagehide', controller.stop);
      controller.stop();
    };
  }, [controller, history, locales]);

  return <AudioContext.Provider value={{state, capabilities, profile, rate, selected, online,
    allowOnline: () => {
      setOnline(true);
      rememberOnlineVoices(locales);
    },
    play: (id, sources) => {void controller.toggle(id, sources, rate);},
    choose: (lang, voice) => {
      controller.stop();
      setSelected((current) => ({...current, [lang]: voice}));
      rememberSpeechVoice(lang, voice, locales);
    },
    changeRate: (value) => {
      controller.stop();
      setRate(value);
      rememberSpeechRate(value, locales);
    },
  }}>{children}</AudioContext.Provider>;
}

function fileSources(expression: ReadableExpression, formats: Set<string>): PlaybackSource[] {
  return expression.audio.filter(({path}) => formats.has(path.split('.').at(-1)!))
    .map(({path, kind, lang}) => ({kind: 'file', url: path, origin: kind, lang}));
}

function expressionVoices(expression: ReadableExpression, voices: SpeechSynthesisVoice[], profile: ReadingContent['audioProfile'],
  online: boolean) {
  return expression.synthesisText === null ? [] : eligibleVoices(voices, expression.lang, profile.script, profile.voiceLocales, {online});
}

/** Card-level audio settings: speed, device voice and the online-voice consent, shown once below the blocks. */
export function AudioSettings({expressions}: {expressions: ReadableExpression[]}) {
  const audio = useContext(AudioContext);
  const text = useNavigationText();
  const {locale} = useNavigation();
  if (!audio?.capabilities) return null;
  const {formats, voices: available} = audio.capabilities;
  const voicesFor = (expression: ReadableExpression, online = audio.online) => expressionVoices(expression, available, audio.profile, online);
  const voiced = expressions.find((expression) => voicesFor(expression).length);
  const voices = voiced ? voicesFor(voiced) : [];
  const voice = voiced && (voices.find(({voiceURI}) => voiceURI === audio.selected[voiced.lang]) ?? voices[0]);
  const playable = expressions.some((expression) => fileSources(expression, formats).length || voicesFor(expression).length);
  const offerOnline = !audio.online && expressions.some((expression) => !fileSources(expression, formats).length &&
    !voicesFor(expression).length && voicesFor(expression, true).length);
  if (!playable && !offerOnline) return null;
  const format = new Intl.NumberFormat(locale);
  return <div className="idiom-audio-settings">
    {playable && <label className="idiom-audio-control">{text.audioRate}
      <select value={audio.rate} onChange={(event) => audio.changeRate(event.currentTarget.value === '0.75' ? 0.75 : 1)}>
        <option value="1">{format.format(1)}×</option><option value="0.75">{format.format(0.75)}×</option>
      </select>
    </label>}
    {voiced && voice && voices.length > 1 && <label className="idiom-audio-control">{text.audioVoice}
      <select value={voice.voiceURI} onChange={(event) => audio.choose(voiced.lang, event.currentTarget.value)}>
        {voices.map((option) => <option key={option.voiceURI} value={option.voiceURI}>{option.name} · {option.lang}</option>)}
      </select>
    </label>}
    {offerOnline && <p className="idiom-audio-online">{text.audioOnlineNotice}{' '}
      <button type="button" className="idiom-button" onClick={audio.allowOnline}>{text.audioOnline}</button>
    </p>}
  </div>;
}

/** Icon-only play button for one expression; its state is announced through a visually hidden status. */
export default function ExpressionAudio({expression}: {expression: ReadableExpression}) {
  const audio = useContext(AudioContext);
  const text = useNavigationText();
  const id = useId();
  if (!audio?.capabilities) return null;
  const voices = expressionVoices(expression, audio.capabilities.voices, audio.profile, audio.online);
  const voice = voices.find(({voiceURI}) => voiceURI === audio.selected[expression.lang]) ?? voices[0];
  const sources = fileSources(expression, audio.capabilities.formats);
  if (voice) sources.push({kind: 'device', voice, text: expression.synthesisText ?? expression.text, online: voice.localService === false});

  const state = audio.state?.controlId === id ? audio.state : undefined;
  const active = state?.status === 'loading' || state?.status === 'playing';
  const action = active ? text.stopAudio : state?.status === 'error' ? text.retryAudio : text.listen;
  const first = sources[0];
  const origin = state?.origin ?? (first?.kind === 'file' ? first.origin : first && (first.voice.localService === false ? 'online' : 'device'));
  const lang = state?.lang ?? (first?.kind === 'file' ? first.lang : voice?.lang);
  const variant = lang && (origin === 'device' || origin === 'online' || lang !== expression.lang) ? ` · ${lang}` : '';
  const status = state?.status === 'playing' ? text.audioPlaying : state?.status === 'loading' ? text.audioLoading : undefined;
  return <div className="idiom-audio-controls">
    <button type="button" className="idiom-button idiom-audio-button" aria-label={`${action} · ${expression.text}`} title={action}
      aria-pressed={active} disabled={!sources.length} onClick={() => audio.play(id, sources)}>
      <Icon name={active ? 'stop' : 'audio'} filled={active} size={20}/>
    </button>
    <span role="status" className={state?.status === 'error' ? 'idiom-audio-error' : 'idiom-visually-hidden'}>
      {state?.status === 'error' ? text.audioError : origin ? <>
        {status && `${status} · `}{text.audioOrigin[origin]}{variant}
      </> : text.audioUnavailable}
    </span>
  </div>;
}
