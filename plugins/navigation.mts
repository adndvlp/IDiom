import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import type {LoadContext, Plugin} from '@docusaurus/types';
import {messagesFor} from '../src/domain/localization/messages.mts';
import {buildNavigation, navigationInputs} from './navigation-data.mts';

export default function navigation(context: LoadContext, rawOptions: unknown): Plugin<ReturnType<typeof buildNavigation>> {
  const options = rawOptions as {siteBase: string; contentDir?: string};
  const locale = context.i18n.currentLocale;
  const directory = resolve(context.siteDir, options.contentDir ?? 'src/generated/content');
  const inputs = navigationInputs(locale);
  return {
    name: 'idiom-navigation',
    getPathsToWatch: () => inputs.map((file) => join(directory, file)),
    async loadContent() {
      const entries = await Promise.all(inputs.map(async (file) => [file, await readFile(join(directory, file), 'utf8')] as const));
      const content = buildNavigation(new Map(entries), locale, context.baseUrl, options.siteBase);
      const {defaultLocale, locales} = context.i18n;
      const homes = content.global.homes;
      if (homes[0]?.locale !== defaultLocale || homes.length !== locales.length ||
          homes.some((home) => !locales.includes(home.locale))) {
        throw new Error('Los locales del manifiesto deben coincidir con la configuración de Docusaurus.');
      }
      for (const home of homes) messagesFor(home.locale);
      return content;
    },
    async contentLoaded({content, actions}) {
      actions.setGlobalData(content.global);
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
      const module = {rules: [{test: /\.mts$/, include: resolve(context.siteDir, 'src'), use: getJSLoader({isServer})}]};
      if (isServer) return {module, cache};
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
