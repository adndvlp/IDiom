import type {Config} from '@docusaurus/types';
import type {Options, ThemeConfig} from '@docusaurus/preset-classic';
import {join} from 'node:path';
import {resolveSiteSettings} from './config/site-settings.mts';

const settings = resolveSiteSettings(process.env);

const config: Config = {
  title: 'IDiom',
  favicon: 'idiom.svg',
  storage: {type: 'localStorage', namespace: 'idiom'},
  ...settings,
  plugins: [['./plugins/navigation.mts', {siteBase: settings.baseUrl}]],
  // Keep the classic layout and providers while shipping just the styles IDiom uses.
  themes: [({siteDir}) => ({
    name: 'idiom-styles',
    configureWebpack(_config, _isServer, {currentBundler}) {
      return {plugins: [new currentBundler.instance.NormalModuleReplacementPlugin(
        /[\\/]infima[\\/]dist[\\/]css[\\/]default[\\/]default(?:-rtl)?\.css$/,
        join(siteDir, 'src/css/base.css'),
      )]};
    },
  })],
  trailingSlash: true,
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {onBrokenMarkdownLinks: 'throw'},
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    localeConfigs: {
      es: {label: 'Español', htmlLang: 'es', direction: 'ltr'},
      en: {label: 'English', htmlLang: 'en', direction: 'ltr'},
    },
  },
  presets: [
    ['classic', {
      docs: false,
      blog: false,
      theme: {customCss: './src/css/custom.css'},
    } satisfies Options],
  ],
  themeConfig: {
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'IDiom',
      items: [],
    },
  } satisfies ThemeConfig,
};

export default config;
