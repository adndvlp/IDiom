import type {RootContent} from 'mdast';
import {fromMarkdown} from 'mdast-util-from-markdown';
import {ContentError} from './schema.mts';
import type {CardKey} from './types.mts';

export type MarkdownNode =
  | {type: 'text' | 'inlineCode'; value: string}
  | {type: 'code'; value: string; language: string | null}
  | {type: 'break' | 'thematicBreak'}
  | {type: 'paragraph' | 'emphasis' | 'strong' | 'blockquote' | 'listItem'; children: MarkdownNode[]}
  | {type: 'heading'; depth: number; children: MarkdownNode[]}
  | {type: 'list'; ordered: boolean; start: number | null; children: MarkdownNode[]}
  | {type: 'link'; url: string; children: MarkdownNode[]};

const cardLink = /^card:([a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*)$/;

export function linkedCard(url: string): CardKey | undefined {
  return cardLink.exec(url)?.[1] as CardKey | undefined;
}

export function publicUrl(url: string, location: string): string {
  let parsed: URL | undefined;
  if (/^https?:\/\/[^\\\s]+$/i.test(url)) {
    try {
      parsed = new URL(url);
    } catch {
      // The error below includes the editorial location.
    }
  }
  if (!parsed || parsed.username || parsed.password) {
    throw new ContentError('url', location, 'se requiere una URL HTTP(S) absoluta y sin credenciales');
  }
  return parsed.href;
}

export function parseMarkdown(markdown: string, location: string): MarkdownNode[] {
  const {children} = fromMarkdown(markdown);
  const definitions = new Map<string, string>();
  for (const node of children) {
    if (node.type !== 'definition') continue;
    if (definitions.has(node.identifier)) throw new ContentError('markdown', location, 'definición de enlace duplicada');
    definitions.set(node.identifier, node.url);
  }

  function link(url: string, nodes: RootContent[]): MarkdownNode {
    return {type: 'link', url: linkedCard(url) ? url : publicUrl(url, location), children: convert(nodes)};
  }

  function convert(nodes: RootContent[]): MarkdownNode[] {
    return nodes.flatMap((node): MarkdownNode | MarkdownNode[] => {
      switch (node.type) {
        case 'html':
        case 'text': return {type: 'text', value: node.value};
        case 'inlineCode': return {type: node.type, value: node.value};
        case 'code': return {type: node.type, value: node.value, language: node.lang ?? null};
        case 'break':
        case 'thematicBreak': return {type: node.type};
        case 'paragraph':
        case 'emphasis':
        case 'strong':
        case 'blockquote':
        case 'listItem': return {type: node.type, children: convert(node.children)};
        case 'heading': return {type: node.type, depth: node.depth, children: convert(node.children)};
        case 'list': return {type: node.type, ordered: node.ordered === true, start: node.start ?? null,
          children: convert(node.children)};
        case 'link': return link(node.url, node.children);
        case 'linkReference': {
          const url = definitions.get(node.identifier);
          if (!url) throw new ContentError('markdown', location, 'referencia de enlace sin definición');
          return link(url, node.children);
        }
        case 'definition': return [];
        default: throw new ContentError('markdown', location, `tipo de nodo no admitido: ${node.type}`);
      }
    });
  }

  for (const url of definitions.values()) {
    if (!linkedCard(url)) publicUrl(url, location);
  }
  return convert(children);
}

export function* markdownLinks(nodes: MarkdownNode[]): Generator<CardKey> {
  for (const node of nodes) {
    const card = node.type === 'link' ? linkedCard(node.url) : undefined;
    if (card) yield card;
    if ('children' in node) yield* markdownLinks(node.children);
  }
}
