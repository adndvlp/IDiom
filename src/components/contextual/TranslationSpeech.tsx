import {useEffect, useId, useState} from 'react';
import {eligibleVoices} from '../../domain/audio/voices.mts';
import {playBrowserAudio} from '../../services/audio/browser.mts';
import {createPlaybackController} from '../../services/audio/playback.mts';
import type {PlaybackState} from '../../services/audio/playback.mts';
import {useNavigationText} from '../navigation/navigation';

export default function TranslationSpeech({target, output}: {target: string; output: string}) {
  const text = useNavigationText();
  const id = useId();
  const [state, setState] = useState<PlaybackState>();
  const [voice, setVoice] = useState<SpeechSynthesisVoice>();
  const [controller] = useState(() => createPlaybackController(playBrowserAudio, setState));

  useEffect(() => {
    const speech = window.speechSynthesis;
    const locale = new Intl.Locale(target);
    const script = locale.maximize().script!;
    function refresh() {
      let voices: SpeechSynthesisVoice[] = [];
      try { voices = speech?.getVoices() ?? []; } catch { /* Synthesis is optional. */ }
      const variants = voices.flatMap(({lang}) => {
        try { return [new Intl.Locale(lang.replaceAll('_', '-')).baseName]; } catch { return []; }
      });
      setVoice(eligibleVoices(voices, target, script, Array.from(new Set(variants)).sort())[0]);
    }
    refresh();
    speech?.addEventListener('voiceschanged', refresh);
    return () => {
      speech?.removeEventListener('voiceschanged', refresh);
      controller.stop();
    };
  }, [controller, target]);

  if (!voice) return null;
  const playing = state?.status === 'loading' || state?.status === 'playing';
  return <>
    <button type="button" className="idiom-button" onClick={() => void controller.toggle(id, [{kind: 'device', voice, text: output}], 1)}>
      {playing ? text.stopAudio : state?.status === 'error' ? text.retryAudio : text.listen}
    </button>
    <span>{text.audioOrigin.device} · {voice.lang}</span>
    {state?.status === 'error' && <span role="alert">{text.audioError}</span>}
  </>;
}
