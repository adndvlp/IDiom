export type SpeechRate = 0.75 | 1;
export type AudioOrigin = 'recorded' | 'generated' | 'device' | 'online';
export type PlaybackSource = {kind: 'file'; url: string; lang: string; origin: 'recorded' | 'generated'} |
  {kind: 'device'; voice: SpeechSynthesisVoice; text: string; online?: boolean};

export interface PlaybackState {
  controlId: string;
  status: 'loading' | 'playing' | 'error';
  origin: AudioOrigin;
  lang: string;
}

export type PlayAudio = (source: PlaybackSource, rate: SpeechRate, signal: AbortSignal, onPlaying: () => void) => Promise<void>;

export function createPlaybackController(play: PlayAudio, onChange: (state?: PlaybackState) => void) {
  let active: {controlId: string; controller: AbortController} | undefined;

  function stop() {
    const previous = active;
    active = undefined;
    previous?.controller.abort();
    onChange();
  }

  return {stop, async toggle(controlId: string, sources: readonly PlaybackSource[], rate: SpeechRate) {
    if (active?.controlId === controlId) {
      stop();
      return;
    }
    if (!sources.length) return;
    active?.controller.abort();
    const request = {controlId, controller: new AbortController()};
    active = request;
    const {signal} = request.controller;
    for (const [index, source] of sources.entries()) {
      const origin = source.kind === 'device' ? (source.voice.localService === false ? 'online' : 'device') : source.origin;
      const lang = source.kind === 'device' ? source.voice.lang : source.lang;
      onChange({controlId, origin, lang, status: 'loading'});
      try {
        await play(source, rate, signal, () => {
          if (active === request) onChange({controlId, origin, lang, status: 'playing'});
        });
        if (active === request) {
          active = undefined;
          onChange();
        }
        return;
      } catch {
        if (active !== request) return;
        if (index === sources.length - 1) {
          active = undefined;
          onChange({controlId, origin, lang, status: 'error'});
        }
      }
    }
  }};
}
