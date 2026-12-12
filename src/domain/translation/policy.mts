export const translationLimit = 2_000;
export const translationTimeout = 30_000;

export function codePointCount(text: string): number {
  let count = 0;
  for (const _ of text) count++;
  return count;
}

export interface TranslationRelease {
  source: string;
  target: string;
  version: string;
  platform: string;
  mobile: boolean;
  evidence: string;
  pivot?: string;
}

export function canonicalTag(value: unknown): value is string {
  try {
    return typeof value === 'string' && new Intl.Locale(value).baseName === value;
  } catch {
    return false;
  }
}

export function translationReleases(input: unknown): readonly TranslationRelease[] {
  if (!Array.isArray(input)) throw new Error('Se esperaba una lista de acreditaciones de traducción.');
  const seen = new Set<string>();
  return input.map((item: unknown, index) => {
    if (!item || typeof item !== 'object') throw new Error(`Acreditación inválida en la posición ${index + 1}.`);
    const entry = item as Record<string, unknown>;
    const {source, target, version, platform, mobile, evidence, pivot} = entry;
    const fields = ['source', 'target', 'version', 'platform', 'mobile', 'evidence', 'pivot'];
    if (Object.keys(entry).some((key) => !fields.includes(key)) ||
        !canonicalTag(source) || !canonicalTag(target) || source === target ||
        typeof version !== 'string' || !/^\d+(?:\.\d+){3}$/.test(version) ||
        typeof platform !== 'string' || !['macOS', 'Windows', 'Linux', 'Chrome OS', 'Android'].includes(platform) ||
        typeof mobile !== 'boolean' || (mobile && platform !== 'Android') ||
        typeof evidence !== 'string' || !/^specs\/verification\/P08\/[a-z0-9-]+\.md$/.test(evidence) ||
        (pivot !== undefined && (!canonicalTag(pivot) || pivot === source || pivot === target))) {
      throw new Error(`Acreditación inválida en la posición ${index + 1}.`);
    }
    const key = JSON.stringify([source, target, version, platform, mobile]);
    if (seen.has(key)) throw new Error(`Acreditación de traducción duplicada en la posición ${index + 1}.`);
    seen.add(key);
    return item as TranslationRelease;
  });
}
