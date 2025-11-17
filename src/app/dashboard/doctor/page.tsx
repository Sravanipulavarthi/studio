
'use client';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

export default function DoctorPortalPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-2xl font-headline">Doctor's Dashboard</CardTitle>
                <CardDescription>This page is currently under construction.</CardDescription>
            </CardHeader>
            <CardContent>
                <p>The Doctor's Dashboard has been temporarily disabled to resolve issues with the main application. It will be restored in a future update.</p>
            </CardContent>
        </Card>
    );
}
