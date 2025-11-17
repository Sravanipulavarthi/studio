
'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { Auth, getAuth, onAuthStateChanged } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';
import { firebaseConfig } from './config';
import { Loader2 } from 'lucide-react';

export interface FirebaseContextValue {
  firebaseApp: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
}

const FirebaseContext = createContext<FirebaseContextValue | null>(null);

export function FirebaseProvider({ children }: { children: ReactNode }) {
  const [instances, setInstances] = useState<FirebaseContextValue | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This effect runs only on the client
    const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
    const authInstance = getAuth(app);
    const firestoreInstance = getFirestore(app);

    setInstances({
      firebaseApp: app,
      auth: authInstance,
      firestore: firestoreInstance,
    });

    // onAuthStateChanged is the most reliable way to know when Firebase Auth is ready.
    // It will fire immediately with the current user state.
    const unsubscribe = onAuthStateChanged(authInstance, user => {
      setLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  if (loading || !instances) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="text-muted-foreground">Initializing Application...</p>
        </div>
      </div>
    );
  }

  // Once loading is false, and we have instances, it's safe to render children
  return (
    <FirebaseContext.Provider value={instances}>
      {children}
    </FirebaseContext.Provider>
  );
}

export const useFirebase = (): FirebaseContextValue | null => {
  return useContext(FirebaseContext);
};

export const useFirebaseApp = (): FirebaseApp | null => {
  const context = useContext(FirebaseContext);
  return context ? context.firebaseApp : null;
};

export const useAuth = (): Auth | null => {
  const context = useContext(FirebaseContext);
  return context ? context.auth : null;
};

export const useFirestore = (): Firestore | null => {
  const context = useContext(FirebaseContext);
  return context ? context.firestore : null;
};
