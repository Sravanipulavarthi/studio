"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PawPrint } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

function LoginPageContents() {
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
          <Button variant="outline" className="w-full">
            Login with Google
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
    <Card className="mx-auto max-w-sm w-full shadow-2xl">
      <CardHeader className="space-y-1 text-center items-center">
        <div className="flex justify-center items-center gap-2">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-8 w-48" />
        </div>
        <Skeleton className="h-4 w-64" />
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-10 w-full" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-10 w-full" />
          </div>
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
         <Skeleton className="h-4 w-48 mt-4 mx-auto" />
      </CardContent>
    </Card>
  )
}


export default function LoginPage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      {isClient ? <LoginPageContents /> : <LoginPageSkeleton />}
    </div>
  );
}
