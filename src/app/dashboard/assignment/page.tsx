
"use client";

import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { doctors, cases as initialCases, CaseStatus } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import { PawPrint, UserCheck, PlusCircle } from "lucide-react";
import { CaseTimeline } from "@/components/case-timeline";
import { CaseDetailsSidebar } from "@/components/case-details-sidebar";
import { cn } from "@/lib/utils";
import React from 'react';
import { getFoodRecommendation } from "@/ai/flows/food-recommendation";
import { CreateCaseDialog } from "@/components/create-case-dialog";

type Case = (typeof initialCases)[0];

const animalIcons: { [key: string]: React.ElementType } = {
  Cow: () => <PawPrint className="h-5 w-5 text-gray-500" />,
  Goat: () => <PawPrint className="h-5 w-5 text-green-500" />,
  Buffalo: () => <PawPrint className="h-5 w-5 text-blue-500" />,
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case "Open":
      return <Badge variant="destructive">Open</Badge>;
    case "In Progress":
      return <Badge variant="secondary">In Progress</Badge>;
    case "Closed":
      return <Badge>Closed</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

export default function AssignmentPage() {
  const [cases, setCases] = useState(initialCases);
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [animalFilter, setAnimalFilter] = useState("all");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const { toast } = useToast();

  const updateCaseInList = (caseId: string, updates: Partial<Case>) => {
    const updatedCases = cases.map(c => c.id === caseId ? { ...c, ...updates } : c);
    setCases(updatedCases);

    if (selectedCase?.id === caseId) {
        const updatedSelectedCase = updatedCases.find(c => c.id === caseId) || null;
        setSelectedCase(updatedSelectedCase);
    }
  }

  const handleAssignDoctor = async (caseId: string, doctorName: string) => {
    const targetCase = cases.find(c => c.id === caseId);
    if (!targetCase) return;

    toast({
        title: "Assigning Doctor & Getting Recommendations...",
        description: "Please wait a moment.",
    });

    let foodRecommendation = "Could not retrieve recommendation.";
    try {
        const result = await getFoodRecommendation({ symptoms: targetCase.symptoms });
        foodRecommendation = result.recommendation;
    } catch(e) {
        console.error("Failed to get food recommendation", e);
    }


    updateCaseInList(caseId, {
        assignedDoctor: doctorName, 
        status: "In Progress", 
        currentStatus: "Assigned",
        details: {
            ...targetCase.details,
            aiFoodRecommendation: foodRecommendation,
        }
    });

    toast({
      title: "Doctor Assigned!",
      description: `${doctorName} has been assigned and an AI food recommendation has been generated.`,
    });
    toast({
        title: "Doctor ETA",
        description: "Doctor will arrive in approx 40 minutes 🚑",
      });
  };

  const handleUpdateStatus = (caseId: string, newStatus: CaseStatus, updates: Partial<Case> = {}) => {
      const isClosed = newStatus === "Completed";
      const finalUpdates: Partial<Case> = {
          currentStatus: newStatus,
          status: isClosed ? "Closed" : "In Progress",
          ...updates,
      }
      
      updateCaseInList(caseId, finalUpdates);

      toast({
          title: "Case Status Updated",
          description: `The case is now marked as "${newStatus}".`
      })
  }

  const handleCreateCase = (newCaseData: Omit<Case, 'id' | 'status' | 'assignedDoctor' | 'currentStatus' | 'timeline' | 'details' | 'priority' | 'location' | 'imageUrl'> & { symptoms: string }) => {
    const newCase: Case = {
        id: `CASE${String(cases.length + 1).padStart(3, '0')}`,
        ...newCaseData,
        status: "Open",
        assignedDoctor: null,
        currentStatus: "Reported",
        timeline: ["Reported", "Assigned", "Accepted", "Visited", "Completed"],
        priority: "Medium",
        location: "Unknown Location",
        imageUrl: null,
        details: {
            aiDiagnosis: "Pending AI analysis.",
            suggestedMedicines: "Pending AI analysis.",
            doctorNotes: "",
            aiFoodRecommendation: "",
        },
    };
    setCases([newCase, ...cases]);
    toast({
        title: "Case Created",
        description: `New case ${newCase.id} for ${newCase.animal} has been added.`,
    });
  };
  
  const filteredCases = cases.filter(c => {
      const statusMatch = statusFilter === 'all' || c.status === statusFilter;
      const animalMatch = animalFilter === 'all' || c.animal === animalFilter;
      return statusMatch && animalMatch;
  });

  const uniqueAnimals = [...new Set(initialCases.map(c => c.animal))];

  return (
    <>
    <CreateCaseDialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen} onCreateCase={handleCreateCase} />
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
      <div className={cn("lg:col-span-2 space-y-6", selectedCase ? "hidden lg:block" : "lg:col-span-3")}>
        <Card>
            <CardHeader className="flex flex-row justify-between items-center">
                <div>
                    <CardTitle className="text-2xl font-headline">
                        Manual Doctor Assignment
                    </CardTitle>
                    <CardDescription>
                        Select a case to view details and assign a veterinarian.
                    </CardDescription>
                </div>
                <Button onClick={() => setIsCreateDialogOpen(true)}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create New Case
                </Button>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="flex-1">
                        <label className="text-sm font-medium mb-2 block">Filter by Status</label>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Filter by Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Statuses</SelectItem>
                                <SelectItem value="Open">Open</SelectItem>
                                <SelectItem value="In Progress">In Progress</SelectItem>
                                <SelectItem value="Closed">Closed</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex-1">
                        <label className="text-sm font-medium mb-2 block">Filter by Animal</label>
                        <Select value={animalFilter} onValueChange={setAnimalFilter}>
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Filter by Animal" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Animals</SelectItem>
                                {uniqueAnimals.map(animal => (
                                    <SelectItem key={animal} value={animal}>{animal}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            
                <div className="grid gap-6 md:grid-cols-1 xl:grid-cols-2">
                    {filteredCases.map((c) => {
                        const AnimalIcon = animalIcons[c.animal] || PawPrint;
                        return (
                            <Card key={c.id} className="flex flex-col hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedCase(c)}>
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <CardTitle className="flex items-center gap-2 text-lg">
                                                <AnimalIcon />
                                                <span>{c.animal} - {c.id}</span>
                                            </CardTitle>
                                            <CardDescription>Farmer: {c.farmer}</CardDescription>
                                        </div>
                                        {getStatusBadge(c.status)}
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-grow space-y-4">
                                    <p className="text-sm text-muted-foreground line-clamp-2">{c.symptoms}</p>
                                </CardContent>
                                <CardFooter className="flex-col items-start gap-4 pt-4 border-t">
                                    <h4 className="text-sm font-semibold">Case Progress</h4>
                                    <CaseTimeline steps={c.timeline} currentStep={c.currentStatus} />
                                </CardFooter>
                            </Card>
                        )
                    })}
                </div>
                {filteredCases.length === 0 && (
                    <div className="text-center py-10 text-muted-foreground border-2 border-dashed rounded-lg">
                        <p>No cases match the current filters.</p>
                    </div>
                )}
            </CardContent>
        </Card>
      </div>

      <div className={cn("lg:col-span-1", !selectedCase && "hidden")}>
         {selectedCase && (
            <CaseDetailsSidebar 
                caseData={selectedCase} 
                onClose={() => setSelectedCase(null)} 
                doctors={doctors}
                onAssignDoctor={handleAssignDoctor}
                onUpdateStatus={handleUpdateStatus}
            />
         )}
      </div>
    </div>
    </>
  );
}
