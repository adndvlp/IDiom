import type {Config} from '@docusaurus/types';
import type {Options, ThemeConfig} from '@docusaurus/preset-classic';
import {resolveSiteSettings} from './config/site-settings.mts';

const settings = resolveSiteSettings(process.env);

const config: Config = {
  title: 'IDiom',
  ...settings,
  plugins: [['./plugins/navigation.mts', {siteBase: settings.baseUrl}]],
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
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'IDiom',
      items: [],
    },
  } satisfies ThemeConfig,
};

export default config;
