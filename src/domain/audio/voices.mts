export function matchingPronunciation(candidate: Intl.Locale, target: Intl.Locale, script: string): boolean {
  return candidate.language === target.language && candidate.maximize().script === script &&
    (!target.region || candidate.region === target.region);
}

export function eligibleVoices<T extends {lang: string; voiceURI: string; localService: boolean}>(voices: readonly T[],
  lang: string, script: string, variants: readonly string[]): T[] {
  const target = new Intl.Locale(lang);
  const preference = [lang, ...variants];
  const matches: {voice: T; rank: number}[] = [];
  const seen = new Set<string>();
  for (const voice of voices) {
    if (voice.localService !== true || !voice.voiceURI || seen.has(voice.voiceURI)) continue;
    try {
      const locale = new Intl.Locale(voice.lang.replaceAll('_', '-'));
      const rank = preference.indexOf(locale.baseName);
      if (rank >= 0 && matchingPronunciation(locale, target, script)) {
        seen.add(voice.voiceURI);
        matches.push({voice, rank});
      }
    } catch { /* The browser may report an unrecognized locale. */ }
  }
  return matches.sort((a, b) => a.rank - b.rank || (a.voice.voiceURI < b.voice.voiceURI ? -1 : 1)).map(({voice}) => voice);
}
