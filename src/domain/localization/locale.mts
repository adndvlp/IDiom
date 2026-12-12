export const localeQuery = 'lang';

export function matchBrowserLocale(languages: readonly string[], supported: readonly string[]): string | undefined {
  for (const language of languages) {
    let candidate: string;
    try {
      candidate = new Intl.Locale(language).baseName;
    } catch {
      continue;
    }
    while (candidate) {
      const match = supported.find((locale) => locale.toLowerCase() === candidate.toLowerCase());
      if (match) return match;
      candidate = candidate.substring(0, candidate.lastIndexOf('-'));
    }
  }
}
