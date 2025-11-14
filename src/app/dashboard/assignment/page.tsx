"use client"

import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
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

export default function AssignmentPage() {
  const [cases, setCases] = useState(initialCases);
  const { toast } = useToast();

  const handleAssignDoctor = (caseId: string, doctorName: string) => {
    setCases(prevCases => prevCases.map(c => 
      c.id === caseId ? { ...c, assignedDoctor: doctorName, status: "In Progress" } : c
    ));
    toast({
        title: "Doctor Assigned!",
        description: `${doctorName} has been assigned to case ${caseId}.`,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Manual Doctor Assignment</CardTitle>
        <CardDescription>
          Assign veterinarians to open cases that require attention.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Case ID</TableHead>
              <TableHead>Animal</TableHead>
              <TableHead>Symptoms</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[250px]">Assign Veterinarian</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cases.filter(c => c.status === "Open" || c.status === "In Progress").map((c) => (
              <TableRow key={c.id}>
                <TableCell className="font-medium">{c.id}</TableCell>
                <TableCell>{c.animal}</TableCell>
                <TableCell className="max-w-xs truncate">{c.symptoms}</TableCell>
                <TableCell>
                  <Badge variant={c.status === "Open" ? "destructive" : "secondary"}>
                    {c.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  {c.assignedDoctor ? (
                    <span>{c.assignedDoctor}</span>
                  ) : (
                    <Select onValueChange={(value) => handleAssignDoctor(c.id, value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a doctor" />
                      </SelectTrigger>
                      <SelectContent>
                        {doctors.map((doctor) => (
                          <SelectItem key={doctor.id} value={doctor.name}>
                            {doctor.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
