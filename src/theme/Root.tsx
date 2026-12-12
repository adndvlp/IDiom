import type {ReactNode} from 'react';
import {LibraryProvider} from '../components/navigation/library-context';
import LocaleLanding from '../components/localization/LocaleLanding';

export default function Root({children}: {children: ReactNode}) {
  return <LibraryProvider><LocaleLanding/>{children}</LibraryProvider>;
}
