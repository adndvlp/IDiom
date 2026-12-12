import type {FocusEvent, KeyboardEvent} from 'react';

export const disclosureEvents = {
  onBlur({currentTarget, relatedTarget}: FocusEvent<HTMLDetailsElement>) {
    if (relatedTarget && !currentTarget.contains(relatedTarget)) currentTarget.open = false;
  },
  onKeyDown(event: KeyboardEvent<HTMLDetailsElement>) {
    const disclosure = event.currentTarget;
    if (event.key !== 'Escape' || !disclosure.open) return;
    event.preventDefault();
    disclosure.open = false;
    disclosure.querySelector('summary')?.focus();
  },
};
