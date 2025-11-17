'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PawPrint, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuth } from '@/firebase/auth/use-auth';
import { useUser } from '@/firebase';

function LoginPageContents() {
  const { signInWithGoogle, loading: authLoading } = useAuth();
  const { user, loading: userLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  if (userLoading || user) {
    return <LoginPageSkeleton />;
  }

  return (
    <Card className="mx-auto max-w-sm w-full shadow-2xl">
      <CardHeader className="space-y-1 text-center">
        <div className="flex justify-center items-center gap-2">
          <PawPrint className="h-8 w-8 text-primary" />
          <CardTitle className="text-3xl font-bold font-headline">
            VetConnect Pro
          </CardTitle>
        </div>
        <CardDescription>
          Enter your credentials to access your dashboard
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="farmer@example.com"
              required
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center">
              <Label htmlFor="password">Password</Label>
              <Link
                href="#"
                className="ml-auto inline-block text-sm underline"
              >
                Forgot your password?
              </Link>
            </div>
            <Input id="password" type="password" required />
          </div>
          <Link href="/dashboard" className="w-full">
            <Button className="w-full">Login</Button>
          </Link>
          <Button variant="outline" className="w-full" onClick={signInWithGoogle} disabled={authLoading}>
             {authLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Please wait...
                </>
              ) : (
                "Login with Google"
              )}
          </Button>
        </div>
        <div className="mt-4 text-center text-sm">
          Don&apos;t have an account?{" "}
          <Link href="#" className="underline">
            Sign up
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

function LoginPageSkeleton() {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <Loader2 className="h-12 w-12 animate-spin text-primary" />
      <p className="text-muted-foreground">Loading...</p>
    </div>
  )
}


export default function LoginPage() {

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <LoginPageContents />
    </div>
  );
}
