
'use client';

import { useUser } from '@/firebase';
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
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function ProfilePage() {
  const { user } = useUser();
  const [isAvailable, setIsAvailable] = useState(true);
  const { toast } = useToast();

  const getInitial = (name?: string | null) => {
    if (!name) return 'U';
    return name.charAt(0).toUpperCase();
  };

  const handleSaveChanges = () => {
    toast({
        title: "Profile Updated",
        description: "Your changes have been saved successfully.",
    });
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">My Profile</CardTitle>
          <CardDescription>
            View and edit your personal information and availability.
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
                    <Badge>Doctor</Badge>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="specialization">Specialization</Label>
                    <Input id="specialization" defaultValue="General Vet, Surgery" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" defaultValue="+91 98765 43210" />
                </div>
            </div>
            
            <div className="flex items-center justify-between rounded-lg border p-4">
                <div className="space-y-0.5">
                    <Label htmlFor="availability-toggle" className="text-base">Availability</Label>
                    <p className="text-sm text-muted-foreground">
                        Set your status to available to receive new case assignments.
                    </p>
                </div>
                <Switch
                    id="availability-toggle"
                    checked={isAvailable}
                    onCheckedChange={setIsAvailable}
                    aria-label="Toggle Availability"
                />
            </div>

        </CardContent>
        <CardFooter>
            <Button onClick={handleSaveChanges}>Save Changes</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
