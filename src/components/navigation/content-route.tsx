import {useEffect, useReducer} from 'react';
import type {ComponentType} from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';
import {useLocation} from '@docusaurus/router';
import {RouteContextProvider} from '@docusaurus/core/lib/client/routeContext';
import type {LanguageNavigation, NavigationPage} from '../../domain/navigation/types.mts';
import type ContentPageComponent from './ContentPage';

type Preloadable = ComponentType & {preload(): Promise<unknown>};
interface Content {ContentPage: typeof ContentPageComponent; page: NavigationPage; language?: LanguageNavigation}

const context = {plugin: {name: 'idiom-navigation', id: 'default'}};
const Missing = ComponentCreator('*', '') as unknown as Preloadable;

export const contentPath = (pathname: string) => pathname.replace(/index\.html$/, '').replace(/([^/])$/, '$1/');

/** One route for every content page (ADR 0018): each page asks for its own data, so the entry file never lists them. */
export default function contentRoute(base: string, version: string) {
  const languages = new Map<string, Promise<LanguageNavigation | null>>();
  const pages = new Map<string, Content | null>();

  async function read<T>(url: string): Promise<T | null> {
    const response = await fetch(`${url}?v=${version}`);
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`${url}: ${response.status}`);
    return await response.json() as T;
  }
  function readLanguage(id: string) {
    const known = languages.get(id);
    if (known) return known;
    const loading = read<LanguageNavigation>(`${base}navigation/languages/${id}.json`);
    languages.set(id, loading);
    loading.catch(() => languages.delete(id));
    return loading;
  }
  async function load(pathname: string) {
    const path = contentPath(pathname);
    if (!path.startsWith(`${base}apuntes/`) || pages.has(path)) return;
    const [{default: ContentPage}, page, language] = await Promise.all([import('./ContentPage'),
      read<NavigationPage>(`${path}page.json`), readLanguage(path.slice(base.length).split('/')[1])]);
    if (!page) await Missing.preload();
    pages.set(path, page && {ContentPage, page, language: language ?? undefined});
  }

  function ContentRoute() {
    const path = contentPath(useLocation().pathname);
    const [, refresh] = useReducer((count: number) => count + 1, 0);
    const content = pages.get(path);
    // Docusaurus loads the address in the bar before showing it. Two quick changes can leave an earlier one without data.
    useEffect(() => {
      if (!pages.has(path)) load(path).then(refresh, () => window.location.reload());
    }, [path]);
    if (content === undefined) return null;
    if (!content) return <Missing/>;
    const {ContentPage, page, language} = content;
    return <RouteContextProvider value={context}><ContentPage page={page} language={language}/></RouteContextProvider>;
  }
  ContentRoute.preload = () => load(window.location.pathname);
  return {path: `${base}apuntes/`, component: ContentRoute};
}
