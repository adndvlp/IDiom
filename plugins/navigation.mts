import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import type {LoadContext, Plugin} from '@docusaurus/types';
import {messagesFor} from '../src/domain/localization/messages.mts';
import {translationReleases} from '../src/domain/translation/policy.mts';
import {publishedTranslationReleases} from '../config/translation-releases.mts';
import {buildNavigation, capabilityPath, navigationInputs, projectCapabilities} from './navigation-data.mts';

type NavigationContent = Omit<ReturnType<typeof buildNavigation>, 'assets' | 'audio'> & {
  assets: Map<string, string | Buffer>;
  capabilities: ReturnType<typeof projectCapabilities>;
  releases: ReturnType<typeof translationReleases>;
};

export default function navigation(context: LoadContext, rawOptions: unknown): Plugin<NavigationContent> {
  const options = rawOptions as {siteBase: string; contentDir?: string; fixtureTranslationReleases?: unknown};
  const locale = context.i18n.currentLocale;
  const directory = resolve(context.siteDir, options.contentDir ?? 'src/generated/content');
  const inputs = navigationInputs(locale);
  return {
    name: 'idiom-navigation',
    getPathsToWatch: () => [...inputs.map((file) => join(directory, file)), join(directory, 'media/**/*')],
    async loadContent() {
      const entries = await Promise.all(inputs.map(async (file) => [file, await readFile(join(directory, file), 'utf8')] as const));
      const navigation = buildNavigation(new Map(entries), locale, context.baseUrl, options.siteBase);
      const {assets: indexes, audio, ...content} = navigation;
      const {defaultLocale, locales} = context.i18n;
      const homes = content.global.homes;
      if (homes[0]?.locale !== defaultLocale || homes.length !== locales.length ||
          homes.some((home) => !locales.includes(home.locale))) {
        throw new Error('Los locales del manifiesto deben coincidir con la configuración de Docusaurus.');
      }
      for (const home of homes) messagesFor(home.locale);
      const releases = translationReleases(options.fixtureTranslationReleases ?? publishedTranslationReleases);
      if (options.fixtureTranslationReleases === undefined) {
        for (const evidence of new Set(releases.map((entry) => entry.evidence))) {
          const report = await readFile(resolve(context.siteDir, evidence), 'utf8');
          if (!report.trim()) throw new Error(`Informe de traducción vacío: ${evidence}`);
        }
      }
      const capabilities = projectCapabilities(navigation, releases);
      const assets = new Map<string, string | Buffer>(indexes);
      assets.set(capabilityPath, JSON.stringify(capabilities));
      if (context.baseUrl === options.siteBase) {
        for (const [path, sha256] of audio) {
          const bytes = await readFile(join(directory, path));
          if (createHash('sha256').update(bytes).digest('hex') !== sha256) throw new Error(`SHA-256 no coincide: ${path}`);
          assets.set(path, bytes);
        }
      }
      return {...content, assets, capabilities, releases};
    },
    async contentLoaded({content, actions}) {
      actions.setGlobalData({...content.global, translationReleases: content.releases, capabilities: content.capabilities});
      const languageFiles = new Map<string, string>();
      for (const [index, {language, ...page}] of content.routes.entries()) {
        if (language && !languageFiles.has(language.id)) {
          languageFiles.set(language.id, await actions.createData(`language-${language.id}.json`, JSON.stringify(language)));
        }
        actions.addRoute({path: page.path, exact: true, component: '@site/src/components/navigation/ContentPage.tsx',
          modules: {page: await actions.createData(`route-${index}.json`, JSON.stringify(page)),
            ...(language && {language: languageFiles.get(language.id)!})}});
      }
    },
    configureWebpack(config, isServer, {currentBundler, getJSLoader}, content) {
      const cache = config.cache && typeof config.cache === 'object' && config.cache.type === 'filesystem'
        ? {...config.cache, name: `${config.cache.name}-idiom-${createHash('sha256').update(`${directory}\0${context.baseUrl}`).digest('hex').slice(0, 12)}`}
        : config.cache;
      const module: {rules: object[]} = {rules: [{test: /\.mts$/, include: resolve(context.siteDir, 'src'), use: getJSLoader({isServer})}]};
      if (isServer) return {module, cache};
      if (config.mode === 'production') {
        const version = createHash('sha256').update(JSON.stringify([...content.assets.keys()].sort()));
        for (const path of [...content.assets.keys()].sort()) version.update(content.assets.get(path)!);
        module.rules.push({enforce: 'pre', test: /[\\/](?:routes\.js|registry\.js|routesChunkNames\.json)$/, include: context.generatedFilesDir,
          use: {loader: resolve(context.siteDir, 'plugins/client-routes.mjs'),
            options: {base: context.baseUrl, routes: content.routes.length, version: version.digest('hex').slice(0, 12)}}});
      }
      return {module, cache, plugins: [{apply(compiler) {
        const name = 'IDiomNavigationAssets';
        compiler.hooks.thisCompilation.tap(name, (compilation) => {
          const {Compilation, sources} = currentBundler.instance;
          compilation.hooks.processAssets.tap({name, stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL}, () => {
            for (const [path, text] of content.assets) compilation.emitAsset(path, new sources.RawSource(text));
          });
        });
      }}]};
    },
  };
}
