
'use client';

import { useState } from 'react';
import { 
  GoogleAuthProvider, 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  signOut as firebaseSignOut, 
  createUserWithEmailAndPassword, 
  updateProfile, 
  sendPasswordResetEmail, 
  type User 
} from 'firebase/auth';
import { doc, setDoc, updateDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useAuth as useFirebaseCoreAuth, useFirestore as useFirebaseCoreFirestore } from '@/firebase';

export function useAuth() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  // These hooks will now only be called AFTER the provider is ready.
  const auth = useFirebaseCoreAuth();
  const firestore = useFirebaseCoreFirestore();

  const handleSuccessfulLogin = (user: User) => {
    if (!firestore || !user.uid) return;
    const userRef = doc(firestore, `users/${user.uid}`);
    setDoc(userRef, {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
    }, { merge: true });
    
    toast({
      title: 'Success',
      description: 'You have successfully logged in.',
    });
    router.push('/dashboard');
  }

  const signInWithGoogle = async (): Promise<void> => {
    if (!auth) return;
    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      handleSuccessfulLogin(result.user);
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

  const signInWithEmail = async (email: string, password: string): Promise<void> => {
    if (!auth) {
      toast({ variant: 'destructive', title: 'Error', description: 'Firebase not initialized.' });
      return;
    }
    setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      handleSuccessfulLogin(userCredential.user);
    } catch (error: any) {
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        // If user doesn't exist or password is "wrong", create a new account for them.
        await signUpWithEmail(email, password, email, true);
      } else {
        toast({
          variant: 'destructive',
          title: 'Authentication Failed',
          description: error.message || 'An unexpected error occurred.',
        });
      }
    } finally {
      setLoading(false);
    }
  }

  const signUpWithEmail = async (email: string, password: string, displayName: string, isFromSignIn = false): Promise<void> => {
    if (!auth) {
        toast({ variant: 'destructive', title: 'Error', description: 'Firebase not initialized.' });
        return;
    };
    if(!isFromSignIn) setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      await updateProfile(user, { displayName });
      
      handleSuccessfulLogin(user);

    } catch (error: any) {
       let description = 'An unexpected error occurred.';
       console.error("Registration Error: ", error);
      if (error.code === 'auth/email-already-in-use') {
        // This case should ideally not be hit if called from signIn, but as a safeguard.
        description = "An account with this email already exists."
      } else if (error.code === 'auth/invalid-email') {
        description = 'The email address is not valid.';
      } else if (error.code === 'auth/weak-password') {
          description = 'The password is too weak.';
      } else {
        description = error.message;
      }
      toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description: description,
      });
    } finally {
      if(!isFromSignIn) setLoading(false);
    }
  }
  
  const updateUserProfile = async (updates: { displayName?: string }) => {
    if (!auth?.currentUser || !firestore) return;
    const user = auth.currentUser;
    setLoading(true);
    try {
      await updateProfile(user, updates);

      const userRef = doc(firestore, `users/${user.uid}`);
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
  
  const sendPasswordReset = async (email: string) => {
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


  const signOut = async () => {
    if (!auth) return;
    try {
      await firebaseSignOut(auth);
      // The user will be redirected via the useUser hook effect on the page
      toast({
        title: 'Logged Out',
        description: 'You have been successfully logged out.',
      });
      router.push('/');
    } catch (error: any) {
        toast({
            variant: "destructive",
            title: "Logout Failed",
            description: error.message,
        });
    }
  };

  return { signInWithGoogle, signInWithEmail, signUpWithEmail, signOut, loading, updateUserProfile, sendPasswordReset };
}
