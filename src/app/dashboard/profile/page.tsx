
'use client';

import { useUser, useAuth as useFbAuth, useFirestore } from '@/firebase';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState, useEffect } from 'react';
import { useAuth as useAppAuth } from '@/firebase/auth/use-auth';
import { Loader2 } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useUser();
  const { updateUserProfile, sendPasswordReset, loading: authLoading } = useAppAuth();
  const auth = useFbAuth();
  const firestore = useFirestore();

  const [displayName, setDisplayName] = useState('');
  
  useEffect(() => {
    if (user?.displayName) {
      setDisplayName(user.displayName);
    }
  }, [user]);


  const getInitial = (name?: string | null) => {
    if (!name) return 'U';
    return name.charAt(0).toUpperCase();
  };

  const handleSaveChanges = async () => {
    if (!auth || !firestore || !auth.currentUser) return;
    if (displayName !== user?.displayName) {
      await updateUserProfile(auth, firestore, auth.currentUser, { displayName });
    }
  }
  
  const handlePasswordReset = async () => {
    if (user?.email && auth) {
      await sendPasswordReset(auth, user.email);
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">My Profile</CardTitle>
          <CardDescription>
            View and edit your personal information.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
            <div className="flex items-center gap-6">
                <Avatar className="h-24 w-24">
                    <AvatarImage src={user?.photoURL || undefined} alt="User avatar" />
                    <AvatarFallback className="text-4xl">{getInitial(user?.displayName)}</AvatarFallback>
                </Avatar>
                <div className="space-y-1">
                    <h2 className="text-2xl font-bold">{user?.displayName}</h2>
                    <p className="text-muted-foreground">{user?.email}</p>
                    <Badge>User</Badge>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="displayName">Display Name</Label>
                    <Input id="displayName" value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" value={user?.email || ''} disabled />
                </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={handleSaveChanges} disabled={authLoading}>
                    {authLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : null}
                    Save Changes
                </Button>
                <Button onClick={handlePasswordReset} variant="outline" disabled={authLoading}>
                     Reset Password by Email
                </Button>
            </div>

        </CardContent>
        <CardFooter>
            <p className="text-sm text-muted-foreground">
                Note: To change your email or profile picture, please use the provider you originally signed up with (e.g., Google account settings).
            </p>
        </CardFooter>
      </Card>
    </div>
  );
}
