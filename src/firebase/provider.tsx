'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { FirebaseApp } from 'firebase/app';
import { Auth, onAuthStateChanged } from 'firebase/auth';
import { Firestore } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
// Import the initialized instances from the client-only file
import { app, auth as appAuth, firestore as appFirestore } from './client';

interface FirebaseContextValue {
  firebaseApp: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
}

const FirebaseContext = createContext<FirebaseContextValue | null>(null);

export function FirebaseProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // onAuthStateChanged is the most reliable way to know when Firebase Auth is ready.
    // It will fire once on initial load, either with a user object or null.
    // This check ensures we don't try to use a dummy server-side auth object.
    if (appAuth && typeof appAuth.onAuthStateChanged === 'function') {
      const unsubscribe = onAuthStateChanged(appAuth, (user) => {
        setLoading(false);
      });
      // Cleanup subscription on unmount
      return () => unsubscribe();
    } else {
      // If we're on the server, we can immediately stop "loading".
      setLoading(false);
    }
  }, []);

  // During SSR or initial client load, show a loading screen.
  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="text-muted-foreground">Connecting to Services...</p>
        </div>
      </div>
    );
  }

  return (
    <FirebaseContext.Provider value={{ firebaseApp: app, auth: appAuth, firestore: appFirestore }}>
      {children}
    </FirebaseContext.Provider>
  );
}

export const useFirebaseApp = (): FirebaseApp => {
  const context = useContext(FirebaseContext);
  if (!context) {
    throw new Error('useFirebaseApp must be used within a FirebaseProvider');
  }
  return context.firebaseApp;
};

export const useAuth = (): Auth => {
  const context = useContext(FirebaseContext);
  if (!context) {
    throw new Error('useAuth must be used within a FirebaseProvider');
  }
  return context.auth;
};

export const useFirestore = (): Firestore => {
  const context = useContext(FirebaseContext);
  if (!context) {
    throw new Error('useFirestore must be used within a FirebaseProvider');
  }
  return context.firestore;
};
