import type {Config} from '@docusaurus/types';
import type {Options, ThemeConfig} from '@docusaurus/preset-classic';
import {resolveSiteSettings} from './config/site-settings.mts';

const config: Config = {
  title: 'IDiom',
  ...resolveSiteSettings(process.env),
  trailingSlash: true,
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {onBrokenMarkdownLinks: 'throw'},
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    localeConfigs: {
      es: {label: 'Español'},
      en: {label: 'English'},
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
      items: [{type: 'localeDropdown', position: 'right'}],
    },
  } satisfies ThemeConfig,
};

export default config;
