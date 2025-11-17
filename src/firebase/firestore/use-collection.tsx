'use client';

import { useState, useEffect } from 'react';
import {
  collection,
  query,
  onSnapshot,
  Query,
  DocumentData,
  CollectionReference,
} from 'firebase/firestore';
import { useFirestore } from '@/firebase';

export function useCollection<T>(
  pathOrQuery: string | Query<T> | CollectionReference<T>
) {
  const db = useFirestore();
  const [data, setData] = useState<T[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!db) return;

    let unsubscribe: () => void;
    setLoading(true);

    try {
      const isPath = typeof pathOrQuery === 'string';
      const ref = isPath
        ? query(collection(db, pathOrQuery))
        : (pathOrQuery as Query<T> | CollectionReference<T>);

      unsubscribe = onSnapshot(
        ref,
        (snapshot) => {
          const docs = snapshot.docs.map(
            (doc) => ({ ...doc.data(), id: doc.id } as T)
          );
          setData(docs);
          setLoading(false);
          setError(null);
        },
        (err) => {
          console.error(err);
          setError(err);
          setLoading(false);
        }
      );
    } catch (err: any) {
      console.error(err);
      setError(err);
      setLoading(false);
    }

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [db, pathOrQuery]);

  return { data, loading, error };
}
