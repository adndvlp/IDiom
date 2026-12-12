export const preferencesKey = 'idiom.preferences.v1';

interface Preferences {
  locale?: string;
  speechRate?: 0.75 | 1;
  palette?: 'dark';
  showGlosses?: boolean;
}

export function parsePreferences(raw: string | null, locales: readonly string[]): Preferences {
  if (!raw) return {};
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
    const {locale, speechRate, palette, showGlosses} = value as Record<string, unknown>;
    const preferences: Preferences = {};
    if (typeof locale === 'string' && locales.includes(locale)) preferences.locale = locale;
    if (speechRate === 0.75 || speechRate === 1) preferences.speechRate = speechRate;
    if (palette === 'dark') preferences.palette = palette;
    if (typeof showGlosses === 'boolean') preferences.showGlosses = showGlosses;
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

export function rememberGlosses(showGlosses: boolean, locales: readonly string[]) {
  updatePreferences({showGlosses}, locales);
}
