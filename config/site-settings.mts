export function resolveSiteSettings(environment: Record<string, string | undefined>) {
  const rawUrl = environment.IDIOM_SITE_URL ?? 'https://adndvlp.github.io';
  const baseUrl = environment.IDIOM_BASE_URL ?? '/';

  let origin: URL;
  try {
    origin = new URL(rawUrl);
  } catch {
    throw new Error('IDIOM_SITE_URL debe ser un origen HTTP(S) válido.');
  }

  if (rawUrl !== origin.origin && rawUrl !== `${origin.origin}/`) {
    throw new Error('IDIOM_SITE_URL debe contener solo el origen, sin ruta ni credenciales.');
  }
  if (origin.protocol !== 'https:' && origin.protocol !== 'http:') {
    throw new Error('IDIOM_SITE_URL debe usar HTTP o HTTPS.');
  }
  if (!/^\/(?:[a-zA-Z0-9_-][a-zA-Z0-9_.-]*\/)*$/.test(baseUrl)) {
    throw new Error('IDIOM_BASE_URL debe ser / o una subruta ASCII con barras inicial y final.');
  }

  return {url: origin.origin, baseUrl};
}
