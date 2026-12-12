import type {ReactNode} from 'react';
import {LibraryProvider} from '../components/navigation/library-context';

export default function Root({children}: {children: ReactNode}) {
  return <LibraryProvider>{children}</LibraryProvider>;
}
