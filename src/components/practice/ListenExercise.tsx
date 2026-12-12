import {useEffect, useRef, useState} from 'react';
import type {PracticeExercise} from '../../learning/types.mts';
import {playBrowserAudio} from '../../services/audio/browser.mts';
import {useNavigationText} from '../navigation/navigation';

export default function ListenExercise({audio, onReady}: {
  audio: NonNullable<PracticeExercise['audio']>; onReady: (useTranscript: boolean) => void;
}) {
  const {practice: text} = useNavigationText();
  const [revealed, setRevealed] = useState(false);
  const [state, setState] = useState<'loading' | 'playing' | 'error'>();
  const playing = useRef<AbortController>(undefined);
  useEffect(() => () => playing.current?.abort(), []);

  function stop() {
    playing.current?.abort();
    playing.current = undefined;
    setState(undefined);
  }

  async function listen() {
    if (playing.current) {
      stop();
      return;
    }
    const controller = new AbortController();
    playing.current = controller;
    setState('loading');
    try {
      await playBrowserAudio({kind: 'file', url: audio.url, lang: audio.lang, origin: audio.origin}, 1, controller.signal,
        () => setState('playing'));
      if (!controller.signal.aborted) {
        onReady(false);
        setState(undefined);
      }
    } catch {
      if (!controller.signal.aborted) setState('error');
    } finally {
      if (playing.current === controller) playing.current = undefined;
    }
  }

  return <div className="idiom-practice-listening">
    <div className="idiom-practice-actions">
      <button type="button" className="idiom-button" onClick={() => void listen()}>
        {state === 'loading' || state === 'playing' ? text.stopAudio : text.audio}
      </button>
      {!revealed && <button type="button" className="idiom-button" onClick={() => {
        stop();
        setRevealed(true);
        onReady(true);
      }}>{text.transcript}</button>}
    </div>
    {state === 'playing' && <p role="status">{text.playback}</p>}
    {state === 'error' && <p role="status">{text.audioError}</p>}
    {revealed && <p lang={audio.lang} dir="auto">{audio.transcript}</p>}
  </div>;
}
