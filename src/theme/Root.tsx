import type {ReactNode} from 'react';
import {LibraryProvider} from '../components/navigation/library-context';
import LocaleLanding from '../components/localization/LocaleLanding';
import ContextualProvider from '../components/contextual/ContextualProvider';
import SearchDialog from '../components/navigation/SearchDialog';
import {useNavigation} from '../components/navigation/navigation';

export default function Root({children}: {children: ReactNode}) {
  const {languages} = useNavigation();
  return <LibraryProvider>
    <LocaleLanding/>
    <ContextualProvider>
      {languages.length ? <SearchDialog>{children}</SearchDialog> : children}
    </ContextualProvider>
  </LibraryProvider>;
}
