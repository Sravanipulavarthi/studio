'use client';

import { useState, useEffect } from 'react';
import {
  doc,
  onSnapshot,
  DocumentReference,
  DocumentData,
} from 'firebase/firestore';
import { useFirestore } from '@/firebase';

export function useDoc<T>(pathOrRef: string | DocumentReference<T>) {
  const db = useFirestore();
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!db) return;

    let unsubscribe: () => void;
    setLoading(true);

    try {
      const isPath = typeof pathOrRef === 'string';
      const ref = isPath
        ? (doc(db, pathOrRef) as DocumentReference<T>)
        : pathOrRef;

      unsubscribe = onSnapshot(
        ref,
        (snapshot) => {
          if (snapshot.exists()) {
            setData({ ...snapshot.data(), id: snapshot.id } as T);
          } else {
            setData(null);
          }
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
  }, [db, pathOrRef]);

  return { data, loading, error };
}
