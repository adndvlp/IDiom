import type {PlayAudio} from './playback.mts';

const startTimeout = 12_000;

type Playback = {start: () => void | Promise<void>; release: (interrupted: boolean) => void};

function untilEnded(signal: AbortSignal, onPlaying: () => void,
  prepare: (started: () => void, finish: (error?: unknown) => void) => Playback): Promise<void> {
  return new Promise((resolve, reject) => {
    signal.throwIfAborted();
    let finished = false;
    const playback = prepare(started, finish);
    const deadline = window.setTimeout(() => finish(new Error('Audio did not start')), startTimeout);
    const abort = () => finish(signal.reason);

    function started() {
      if (!finished) {
        window.clearTimeout(deadline);
        onPlaying();
      }
    }
    function finish(error?: unknown) {
      if (finished) return;
      finished = true;
      window.clearTimeout(deadline);
      signal.removeEventListener('abort', abort);
      playback.release(error !== undefined);
      if (error === undefined) resolve();
      else reject(error);
    }

    signal.addEventListener('abort', abort, {once: true});
    try {
      Promise.resolve(playback.start()).catch((error) => finish(error ?? new Error('Audio playback failed')));
    } catch (error) {
      finish(error);
    }
  });
}

export const playBrowserAudio: PlayAudio = (source, rate, signal, onPlaying) => untilEnded(signal, onPlaying, (started, finish) => {
  if (source.kind === 'file') {
    const audio = new Audio();
    audio.preload = 'none';
    audio.defaultPlaybackRate = rate;
    audio.playbackRate = rate;
    audio.onplaying = started;
    audio.onended = () => finish();
    audio.onerror = () => finish(new Error('Audio file unavailable'));
    return {
      start() {
        audio.src = source.url;
        return audio.play();
      },
      release(interrupted) {
        audio.onplaying = audio.onended = audio.onerror = null;
        if (interrupted) audio.pause();
        audio.removeAttribute('src');
        audio.load();
      },
    };
  }

  if (source.voice.localService !== true && source.online !== true) throw new Error('Online voice requires consent');
  const speech = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance(source.text);
  utterance.voice = source.voice;
  utterance.lang = source.voice.lang.replaceAll('_', '-');
  utterance.rate = rate;
  utterance.onstart = started;
  utterance.onend = () => finish();
  utterance.onerror = () => finish(new Error('Local voice unavailable'));
  return {
    start: () => speech.speak(utterance),
    release(interrupted) {
      utterance.onstart = utterance.onend = utterance.onerror = null;
      if (interrupted) speech.cancel();
    },
  };
});
