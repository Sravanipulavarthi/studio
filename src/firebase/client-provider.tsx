
'use client';

import React, { useState, useEffect } from 'react';
import { initializeFirebase } from './index';
import { FirebaseProvider, FirebaseContextValue } from './provider';
import { FirebaseApp } from 'firebase/app';
import { Auth } from 'firebase/auth';
import { Firestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [firebaseInstances, setFirebaseInstances] = useState<FirebaseContextValue | null>(null);

  useEffect(() => {
    // This ensures that Firebase is initialized only on the client side.
    if (typeof window !== 'undefined' && !firebaseInstances) {
      const { firebaseApp, auth, firestore } = initializeFirebase(firebaseConfig);
      setFirebaseInstances({ firebaseApp, auth, firestore });
    }
  }, [firebaseInstances]);

  if (!firebaseInstances) {
    // You can return a loader here if you want
    return null; 
  }

  return (
    <FirebaseProvider
      firebaseApp={firebaseInstances.firebaseApp as FirebaseApp}
      auth={firebaseInstances.auth as Auth}
      firestore={firebaseInstances.firestore as Firestore}
    >
      {children}
    </FirebaseProvider>
  );
}
