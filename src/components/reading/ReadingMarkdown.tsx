import {createElement} from 'react';
import Link from '@docusaurus/Link';
import type {MarkdownNode} from '../../domain/content/markdown.mts';
import type {ReadingContent} from '../../domain/reading/types.mts';
import StudyText from './StudyText';

export default function ReadingMarkdown({nodes, references, lang}: {
  nodes: MarkdownNode[]; references: ReadingContent['references']; lang: string;
}) {
  return nodes.map((node, index) => {
    if (node.type === 'text') return <StudyText key={index} text={node.value} lang={lang}/>;
    if (node.type === 'inlineCode') return <code key={index}>{node.value}</code>;
    if (node.type === 'code') return <pre key={index}><code>{node.value}</code></pre>;
    if (node.type === 'break') return <br key={index}/>;
    if (node.type === 'thematicBreak') return <hr key={index}/>;
    if (!('children' in node)) return null;
    const children = <ReadingMarkdown nodes={node.children} references={references} lang={lang}/>;
    switch (node.type) {
      case 'paragraph': return <p key={index}>{children}</p>;
      case 'strong': return <strong key={index}>{children}</strong>;
      case 'emphasis': return <em key={index}>{children}</em>;
      case 'blockquote': return <blockquote key={index}>{children}</blockquote>;
      case 'listItem': return <li key={index}>{children}</li>;
      case 'list': return node.ordered ? <ol key={index} start={node.start ?? undefined}>{children}</ol> : <ul key={index}>{children}</ul>;
      case 'heading': return createElement(`h${Math.max(2, node.depth)}`, {key: index}, children);
      case 'link': {
        if (!node.url.startsWith('card:')) return <a key={index} href={node.url}>{children}</a>;
        const reference = references[node.url.slice(5)];
        return reference ? <Link key={index} to={reference.path} autoAddBaseUrl={false}>{children}</Link> : <span key={index}>{children}</span>;
      }
    }
  });
}
