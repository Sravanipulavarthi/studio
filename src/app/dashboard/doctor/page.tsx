
'use client';

import { useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cases as allCases, CaseStatus } from "@/lib/data";
import { PawPrint, CheckCircle, Clock, User, MapPin } from "lucide-react";
import { CaseDetailsSidebar } from "@/components/case-details-sidebar";
import { doctors } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import { cn } from '@/lib/utils';

type Case = (typeof allCases)[0];

const DOCTOR_NAME = "Dr. Anjali Rao"; // Simulating a logged-in doctor

export default function DoctorPortalPage() {
    const [cases, setCases] = useState(allCases);
    const [selectedCase, setSelectedCase] = useState<Case | null>(null);
    const { toast } = useToast();

    const myCases = cases.filter(c => c.assignedDoctor === DOCTOR_NAME);
    const activeCases = myCases.filter(c => c.status === "In Progress");
    const completedCases = myCases.filter(c => c.status === "Closed");
    
    const updateCaseInList = (caseId: string, updates: Partial<Case>) => {
        const updatedCases = cases.map(c => c.id === caseId ? { ...c, ...updates } : c);
        setCases(updatedCases);

        if (selectedCase?.id === caseId) {
            const updatedSelectedCase = updatedCases.find(c => c.id === caseId) || null;
            setSelectedCase(updatedSelectedCase);
        }
    }

    const handleUpdateStatus = (caseId: string, newStatus: CaseStatus) => {
        const isClosed = newStatus === "Completed";
        updateCaseInList(caseId, {
            currentStatus: newStatus,
            status: isClosed ? "Closed" : "In Progress",
        });
        toast({
            title: "Case Status Updated",
            description: `Case ${caseId} is now marked as "${newStatus}".`
        })
    }

    return (
        <>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className={cn("lg:col-span-2 space-y-6", selectedCase ? "hidden lg:block" : "lg:col-span-3")}>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-2xl font-headline">Doctor's Dashboard</CardTitle>
                        <CardDescription>Welcome back, {DOCTOR_NAME}. Here are your assigned cases.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid md:grid-cols-2 gap-4">
                        <Card className="bg-secondary">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium">Active Cases</CardTitle>
                                <Clock className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{activeCases.length}</div>
                            </CardContent>
                        </Card>
                         <Card className="bg-secondary">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium">Completed This Month</CardTitle>
                                <CheckCircle className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{completedCases.length}</div>
                            </CardContent>
                        </Card>
                    </CardContent>
                </Card>

                <div className="space-y-4">
                    <h2 className="text-xl font-semibold">Your Active Cases</h2>
                    <div className="grid gap-6 md:grid-cols-1 xl:grid-cols-2">
                        {activeCases.map((c) => (
                            <Card key={c.id} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedCase(c)}>
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <CardTitle className="flex items-center gap-2 text-lg">
                                            <PawPrint className="text-primary"/>
                                            <span>{c.animal} - {c.id}</span>
                                        </CardTitle>
                                        <Badge variant="secondary">{c.currentStatus}</Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-2 text-sm">
                                     <p className="text-muted-foreground line-clamp-2">{c.symptoms}</p>
                                     <div className="flex items-center text-muted-foreground pt-2">
                                        <User className="mr-2 h-4 w-4 flex-shrink-0" />
                                        <span>Farmer: {c.farmer}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                     {activeCases.length === 0 && <p className="text-muted-foreground text-center py-6">You have no active cases.</p>}
                </div>
                
                 <div className="space-y-4">
                    <h2 className="text-xl font-semibold">Recently Completed</h2>
                    <div className="grid gap-6 md:grid-cols-1 xl:grid-cols-2">
                        {completedCases.map((c) => (
                            <Card key={c.id} className="hover:shadow-lg transition-shadow cursor-pointer opacity-70" onClick={() => setSelectedCase(c)}>
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <CardTitle className="flex items-center gap-2 text-lg">
                                            <PawPrint />
                                            <span>{c.animal} - {c.id}</span>
                                        </CardTitle>
                                        <Badge variant="default">Completed</Badge>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                     <div className="flex items-center text-sm text-muted-foreground">
                                        <User className="mr-2 h-4 w-4 flex-shrink-0" />
                                        <span>Farmer: {c.farmer}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                     {completedCases.length === 0 && <p className="text-muted-foreground text-center py-6">No cases completed yet.</p>}
                </div>

            </div>

             <div className={cn("lg:col-span-1", !selectedCase && "hidden")}>
                {selectedCase && (
                    <CaseDetailsSidebar 
                        caseData={selectedCase} 
                        onClose={() => setSelectedCase(null)} 
                        doctors={doctors}
                        onAssignDoctor={() => {}} // Doctors don't assign other doctors
                        onUpdateStatus={handleUpdateStatus}
                    />
                )}
            </div>
        </div>
        </>
    );
}