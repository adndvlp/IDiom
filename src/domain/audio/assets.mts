import type {AudioAsset} from '../content/types.mts';

export const audioMimeTypes: Readonly<Record<string, string>> = {
  mp3: 'audio/mpeg', wav: 'audio/wav', m4a: 'audio/mp4', ogg: 'audio/ogg',
  opus: 'audio/ogg; codecs=opus', webm: 'audio/webm',
};

export function publicAudioPath(languageId: string, asset: Pick<AudioAsset, 'path' | 'sha256'>): string {
  return `media/${languageId}/${asset.sha256}.${asset.path.split('.').at(-1)}`;
}
