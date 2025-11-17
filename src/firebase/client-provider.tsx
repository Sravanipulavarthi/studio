
'use client';

import React from 'react';
import { FirebaseProvider } from './provider';

export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // The FirebaseProvider now handles initialization correctly.
    // This wrapper remains for structural consistency but could be removed
    // in the future if no other client-specific logic is needed here.
    <FirebaseProvider>
      {children}
    </FirebaseProvider>
  );
}
