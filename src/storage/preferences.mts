import type {SpeechRate} from '../services/audio/playback.mts';

export const preferencesKey = 'idiom.preferences.v1';

interface Preferences {
  locale?: string;
  speechRate?: SpeechRate;
  speechVoices?: Record<string, string>;
  palette?: 'dark' | 'light';
  showGlosses?: boolean;
  onlineVoices?: boolean;
}

export function parsePreferences(raw: string | null, locales: readonly string[]): Preferences {
  if (!raw) return {};
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
    const {locale, speechRate, speechVoices, palette, showGlosses, onlineVoices} = value as Record<string, unknown>;
    const preferences: Preferences = {};
    if (typeof locale === 'string' && locales.includes(locale)) preferences.locale = locale;
    if (speechRate === 0.75 || speechRate === 1) preferences.speechRate = speechRate;
    if (speechVoices && typeof speechVoices === 'object' && !Array.isArray(speechVoices)) {
      const entries = Object.entries(speechVoices).filter(([lang, voice]) =>
        /^[a-z]{2,8}(?:-[a-zA-Z0-9]{2,8}){0,4}$/.test(lang) && typeof voice === 'string' && voice.length > 0 && voice.length <= 512);
      if (entries.length) preferences.speechVoices = Object.fromEntries(entries);
    }
    if (palette === 'dark' || palette === 'light') preferences.palette = palette;
    if (typeof showGlosses === 'boolean') preferences.showGlosses = showGlosses;
    if (onlineVoices === true) preferences.onlineVoices = true;
    return preferences;
  } catch {
    return {};
  }
}

export function readPreferences(locales: readonly string[]): Preferences {
  try {
    return parsePreferences(window.localStorage.getItem(preferencesKey), locales);
  } catch {
    return {};
  }
}

function updatePreferences(changes: Preferences, locales: readonly string[]) {
  try {
    const preferences = readPreferences(locales);
    window.localStorage.setItem(preferencesKey, JSON.stringify({...preferences, ...changes}));
  } catch {
    // Reading controls stay usable for the current page without storage.
  }
}

export function rememberLocale(locale: string, locales: readonly string[]) {
  if (locales.includes(locale)) updatePreferences({locale}, locales);
}

export function rememberPalette(palette: 'dark' | 'light', locales: readonly string[]) {
  updatePreferences({palette}, locales);
}

export function rememberGlosses(showGlosses: boolean, locales: readonly string[]) {
  updatePreferences({showGlosses}, locales);
}

export function rememberOnlineVoices(locales: readonly string[]) {
  updatePreferences({onlineVoices: true}, locales);
}

export function rememberSpeechRate(speechRate: SpeechRate, locales: readonly string[]) {
  updatePreferences({speechRate}, locales);
}

export function rememberSpeechVoice(language: string, voice: string, locales: readonly string[]) {
  const {speechVoices} = readPreferences(locales);
  updatePreferences({speechVoices: {...speechVoices, [language]: voice}}, locales);
}
