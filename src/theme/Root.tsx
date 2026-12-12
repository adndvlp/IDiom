import type {ReactNode} from 'react';
import {LibraryProvider} from '../components/navigation/library-context';
import LocaleLanding from '../components/localization/LocaleLanding';
import ContextualProvider from '../components/contextual/ContextualProvider';

export default function Root({children}: {children: ReactNode}) {
  return <LibraryProvider><LocaleLanding/><ContextualProvider>{children}</ContextualProvider></LibraryProvider>;
}
