import {useCallback, useId, useRef, useState} from 'react';
import type {ReactNode, RefObject} from 'react';
import {useNavigationText} from './navigation';
import Icon from '../Icon';

export function useModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const before = useRef<HTMLElement | null>(null);
  const scroll = useRef(0);
  const [open, setOpen] = useState(false);
  const show = useCallback((trigger?: HTMLElement) => {
    if (!dialog.current || dialog.current.open) return;
    const active = document.activeElement;
    before.current = trigger ?? (active instanceof HTMLElement ? active : null);
    scroll.current = window.scrollY;
    dialog.current.showModal();
    setOpen(true);
  }, []);
  return {
    dialog, open, show,
    close() {dialog.current?.close();},
    afterClose() {
      setOpen(false);
      // Locking the page while the dialog is open can reserve a scrollbar gutter and shorten it.
      if (window.scrollY !== scroll.current) window.scrollTo({top: scroll.current, behavior: 'instant'});
      if (before.current?.isConnected) before.current.focus({preventScroll: true});
    },
  };
}

export function Modal({dialog, title, children, onClose, composing, className}: {
  dialog: RefObject<HTMLDialogElement | null>; title: string; children: ReactNode; onClose: () => void;
  composing?: RefObject<boolean>; className?: string;
}) {
  const heading = useId();
  const text = useNavigationText();
  return (
    <dialog ref={dialog} className={className ? `idiom-dialog ${className}` : 'idiom-dialog'} aria-labelledby={heading} onClose={onClose}
      onCancel={(event) => {if (composing?.current) event.preventDefault();}}
      onClick={(event) => {
        if (event.target !== event.currentTarget || composing?.current) return;
        const {top, right, bottom, left} = event.currentTarget.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
          event.currentTarget.close();
        }
      }}>
      <div className="idiom-dialog-heading">
        <h2 id={heading}>{title}</h2>
        <button type="button" className="idiom-icon-button" aria-label={text.close} title={text.close}
          onClick={() => dialog.current?.close()}><Icon name="close"/></button>
      </div>
      {children}
    </dialog>
  );
}
