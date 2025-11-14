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
import { doctors, cases as initialCases } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import { PawPrint, UserCheck } from "lucide-react";
import { CaseTimeline } from "@/components/case-timeline";
import React from 'react';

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
  const [statusFilter, setStatusFilter] = useState("all");
  const [animalFilter, setAnimalFilter] = useState("all");
  const { toast } = useToast();

  const handleAssignDoctor = (caseId: string, doctorName: string) => {
    setCases((prevCases) =>
      prevCases.map((c) =>
        c.id === caseId
          ? { ...c, assignedDoctor: doctorName, status: "In Progress", currentStatus: "Assigned" }
          : c
      )
    );
    toast({
      title: "Doctor Assigned!",
      description: `${doctorName} has been assigned to case ${caseId}.`,
    });
  };
  
  const filteredCases = cases.filter(c => {
      const statusMatch = statusFilter === 'all' || c.status === statusFilter;
      const animalMatch = animalFilter === 'all' || c.animal === animalFilter;
      return statusMatch && animalMatch;
  });

  const uniqueAnimals = [...new Set(initialCases.map(c => c.animal))];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">
            Manual Doctor Assignment
          </CardTitle>
          <CardDescription>
            Assign veterinarians to open cases that require attention.
          </CardDescription>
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
          
            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
                {filteredCases.map((c) => {
                    const AnimalIcon = animalIcons[c.animal] || PawPrint;
                    return (
                        <Card key={c.id} className="flex flex-col hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <CardTitle className="flex items-center gap-2">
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
                                <div>
                                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2"><UserCheck className="text-primary"/> Assigned Veterinarian</h4>
                                    {c.assignedDoctor ? (
                                        <p className="font-medium text-primary">{c.assignedDoctor}</p>
                                    ) : (
                                        <Select onValueChange={(value) => handleAssignDoctor(c.id, value)}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a doctor" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {doctors.map((doctor) => (
                                                <SelectItem key={doctor.id} value={doctor.name} disabled={doctor.availability === 'Busy'}>
                                                    <div className="flex items-center gap-2">
                                                        <span className={`h-2 w-2 rounded-full ${doctor.availability === 'Available' ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
                                                        <span>{doctor.name}</span>
                                                    </div>
                                                </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    )}
                                </div>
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
  );
}
