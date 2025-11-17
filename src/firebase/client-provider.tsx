
'use client';

import React, { useState, useEffect } from 'react';
import { initializeFirebase } from './index';
import { FirebaseProvider, FirebaseContextValue } from './provider';
import { FirebaseApp } from 'firebase/app';
import { Auth } from 'firebase/auth';
import { Firestore } from 'firebase/firestore';
import { firebaseConfig } from './config';
import { Loader2 } from 'lucide-react';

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
    // Render a loading state until Firebase is initialized.
    // This prevents child components from accessing null Firebase instances.
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="text-muted-foreground">Initializing Application...</p>
        </div>
      </div>
    );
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
