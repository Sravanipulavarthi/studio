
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
  type Auth, 
  type User 
} from 'firebase/auth';
import { doc, setDoc, updateDoc, type Firestore } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export function useAuth() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const signInWithGoogle = async (auth: Auth, firestore: Firestore) => {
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

  const signInWithEmail = async (auth: Auth, firestore: Firestore, email: string, password: string) => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({
        title: 'Success',
        description: 'You have successfully logged in.',
      });
    } catch (error: any) {
      // If user not found or wrong password, create a new user.
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        try {
          await signUpWithEmail(auth, firestore, email, password, email);
        } catch (signUpError: any) {
          toast({
            variant: 'destructive',
            title: 'Authentication Failed',
            description: signUpError.message || "Could not sign in or create an account.",
          });
        }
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

  const signUpWithEmail = async (authInstance: Auth, firestoreInstance: Firestore, email: string, password: string, displayName: string) => {
    setLoading(true);
    try {
      if (!authInstance) {
          throw new Error("Authentication service is not available.");
      }
      const userCredential = await createUserWithEmailAndPassword(authInstance, email, password);
      const user = userCredential.user;
      
      await updateProfile(user, { displayName });
      
      const userRef = doc(firestoreInstance, `users/${user.uid}`);
      
      const userData = {
        uid: user.uid,
        email: user.email,
        displayName: displayName || user.email,
        photoURL: user.photoURL || null,
      };

      await setDoc(userRef, userData);

      toast({
        title: 'Account Created!',
        description: 'You have been successfully registered.',
      });
      // Do not redirect here, allow the useEffect in the page to handle it.
    } catch (error: any) {
       let description = 'An unexpected error occurred.';
       console.error("Registration Error: ", error);
      if (error.code === 'auth/email-already-in-use') {
        // This is expected if we're trying to log in with a wrong password for an existing user.
        // We can just sign them in now.
        try {
            await signInWithEmailAndPassword(authInstance, email, password);
             toast({
                title: 'Success',
                description: 'You have successfully logged in.',
            });
            return;
        } catch(e) {
            description = "An account with this email already exists with a different password."
        }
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
      throw new Error(description); // re-throw to be caught by signInWithEmail
    } finally {
      setLoading(false);
    }
  }
  
  const updateUserProfile = async (auth: Auth, firestore: Firestore, user: User, updates: { displayName?: string }) => {
    if (!user) return;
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
  
  const sendPasswordReset = async (auth: Auth, email: string) => {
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
