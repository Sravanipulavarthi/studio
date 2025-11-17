'use client';

// This file ensures that we initialize Firebase only once on the client side.
// It is safe to be imported in any client component.

import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

let app: FirebaseApp;
let auth: Auth;
let firestore: Firestore;

// The check `typeof window !== 'undefined'` is the key to ensure this code
// only runs on the client. `getApps().length === 0` ensures it only runs once.
if (typeof window !== 'undefined' && getApps().length === 0) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  firestore = getFirestore(app);
} else if (typeof window !== 'undefined') {
  // If the app is already initialized, get the existing instances.
  app = getApp();
  auth = getAuth(app);
  firestore = getFirestore(app);
} else {
  // On the server, we need to provide placeholder/dummy objects
  // so that the app doesn't crash during server-side rendering.
  // These will be replaced by the real client-side instances upon hydration.
  // This is a temporary state and should not be used for any actual Firebase operations.
  app = {} as FirebaseApp;
  auth = {} as Auth;
  firestore = {} as Firestore;
}


export { app, auth, firestore };
