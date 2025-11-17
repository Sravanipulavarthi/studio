
'use client';

import { useState } from 'react';
import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup, signOut as firebaseSignOut, createUserWithEmailAndPassword, updateProfile, sendPasswordResetEmail, type Auth } from 'firebase/auth';
import { doc, setDoc, updateDoc, type Firestore } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export function useAuth() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const signInWithGoogle = async (auth: Auth, firestore: Firestore) => {
    if (!auth || !firestore) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Firebase is not available.',
      });
      return;
    }

    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const userRef = doc(firestore, `users/${user.uid}`);
      await setDoc(userRef, {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
      }, { merge: true });
      toast({
        title: 'Success',
        description: 'You have successfully logged in.',
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Authentication Failed',
        description: error.message || 'An unexpected error occurred.',
      });
    } finally {
      setLoading(false);
    }
  };

  const signInWithEmail = async (auth: Auth, email: string, password: string) => {
    if (!auth) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Firebase authentication is not available.',
      });
      return;
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({
        title: 'Success',
        description: 'You have successfully logged in.',
      });
    } catch (error: any) {
      let description = 'An unexpected error occurred.';
      if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
        description = 'Invalid email or password. Please try again.';
      } else {
        description = error.message;
      }
      toast({
        variant: 'destructive',
        title: 'Authentication Failed',
        description,
      });
    } finally {
      setLoading(false);
    }
  }

  const signUpWithEmail = async (authInstance: Auth, firestoreInstance: Firestore, email: string, password: string, displayName: string) => {
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(authInstance, email, password);
      const user = userCredential.user;
      
      await updateProfile(user, { displayName });
      
      const userRef = doc(firestoreInstance, `users/${user.uid}`);
      
      const userData: {uid: string, email: string | null, displayName: string | null, photoURL?: string} = {
        uid: user.uid, // This line is critical and was missing
        email: user.email,
        displayName: displayName,
      };

      // Only add photoURL if it exists (it won't for email sign-up)
      if (user.photoURL) {
        userData.photoURL = user.photoURL;
      }

      await setDoc(userRef, userData);

      toast({
        title: 'Account Created!',
        description: 'You have been successfully registered.',
      });
    } catch (error: any) {
       let description = 'An unexpected error occurred.';
      if (error.code === 'auth/email-already-in-use') {
        description = 'This email address is already in use.';
      } else {
        description = error.message;
      }
      toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description: description,
      });
    } finally {
      setLoading(false);
    }
  }
  
  const updateUserProfile = async (auth: Auth, firestore: Firestore, updates: { displayName?: string }) => {
    if (!auth?.currentUser || !firestore) return;
    setLoading(true);
    try {
      await updateProfile(auth.currentUser, updates);

      const userRef = doc(firestore, `users/${auth.currentUser.uid}`);
      await updateDoc(userRef, updates);
      
      toast({
        title: "Profile Updated",
        description: "Your changes have been saved successfully.",
      });
    } catch(error: any) {
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  }
  
  const sendPasswordReset = async (auth: Auth, email: string) => {
    if (!auth) return;
    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      toast({
        title: "Password Reset Email Sent",
        description: "Please check your inbox for a link to reset your password.",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Operation Failed",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };


  const signOut = async (auth: Auth) => {
    if (!auth) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Firebase authentication is not available.',
      });
      return;
    }
    await firebaseSignOut(auth);
    router.push('/');
    toast({
      title: 'Logged Out',
      description: 'You have been successfully logged out.',
    });
  };

  return { signInWithGoogle, signInWithEmail, signUpWithEmail, signOut, loading, updateUserProfile, sendPasswordReset };
}
