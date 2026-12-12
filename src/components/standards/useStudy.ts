import {useEffect, useSyncExternalStore} from 'react';
import {applyStudyChange, emptyStudy, validateStudyData} from '../../storage/study-data.mts';
import {createSnapshotStore} from '../../storage/snapshot.mts';

const store = createSnapshotStore({
  name: 'idiom.standards.v1',
  key: 'study',
  empty: emptyStudy,
  decode: validateStudyData,
  encode: (data) => data,
  apply: applyStudyChange,
});

export function useStudy() {
  useEffect(() => store.start(), []);
  const {data, status} = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
  return {marks: data.marks, status, change: store.change};
}
