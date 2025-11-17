
'use client';

import React from 'react';
import { FirebaseProvider } from './provider';

export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // The FirebaseProvider now correctly handles all initialization and loading states.
  // This wrapper ensures it's treated as a client boundary.
  return (
    <FirebaseProvider>
      {children}
    </FirebaseProvider>
  );
}
