import {useEffect, useSyncExternalStore} from 'react';
import {applyReviewChange, emptyReviews, reviewName, validateReviewData} from '../../storage/review-data.mts';
import {createSnapshotStore} from '../../storage/snapshot.mts';
import type {ReviewEvent} from '../../learning/types.mts';

const store = createSnapshotStore({
  name: reviewName,
  key: 'reviews',
  empty: emptyReviews,
  decode: validateReviewData,
  encode: (data) => data,
  apply: applyReviewChange,
});

export function useReviews() {
  useEffect(() => store.start(), []);
  const {data, status} = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
  return {data, status, change: store.change, record};
}

async function record(event: ReviewEvent) {
  await store.change({kind: 'record', event});
  return store.getSnapshot().data.events.some(({id}) => id === event.id);
}
