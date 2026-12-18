import {createContext, useContext} from 'react';
import type {ContextSeed} from '../../domain/contextual/types.mts';
import {useNavigationText} from '../navigation/navigation';
import Icon from '../Icon';

export const ContextualEntry = createContext<ContextSeed | undefined>(undefined);
export const OpenContextual = createContext<((trigger: HTMLElement, seed?: ContextSeed) => void) | undefined>(undefined);

export default function ContextualButton({seed, expression, header = false}: {
  seed?: ContextSeed; expression?: string; header?: boolean;
}) {
  const {contextual: text, interface: ui} = useNavigationText();
  const entry = useContext(ContextualEntry);
  const open = useContext(OpenContextual);
  if (!open) return null;
  const label = header ? text.title : text.open;
  return <button type="button" className={header ? 'idiom-tool' : 'idiom-button'} title={header ? label : undefined}
    aria-label={expression ? `${label} · ${expression}` : label} aria-haspopup="dialog"
    onClick={(event) => open(event.currentTarget, seed ?? entry)}>
    <Icon name="translate" size={header ? 21 : 18}/>{header ? <span>{ui.lookup}</span> : label}
  </button>;
}
