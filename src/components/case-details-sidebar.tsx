
"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cases, doctors } from "@/lib/data";
import { PawPrint, Stethoscope, Lightbulb, Pill, BookText, Upload, X } from "lucide-react";

type Case = (typeof cases)[0];
type Doctor = (typeof doctors)[0];

interface CaseDetailsSidebarProps {
  caseData: Case;
  doctors: Doctor[];
  onClose: () => void;
  onAssignDoctor: (caseId: string, doctorName: string) => void;
}

export function CaseDetailsSidebar({ caseData, doctors, onClose, onAssignDoctor }: CaseDetailsSidebarProps) {
    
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

    return (
        <Card className="sticky top-6">
            <CardHeader className="flex flex-row items-center justify-between">
                <div className="space-y-1">
                    <CardTitle className="text-xl">Case: {caseData.id}</CardTitle>
                    <CardDescription>Details and Actions</CardDescription>
                </div>
                <Button variant="ghost" size="icon" onClick={onClose}>
                    <X className="h-5 w-5" />
                    <span className="sr-only">Close</span>
                </Button>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Animal Details */}
                <div>
                    <h3 className="text-lg font-semibold flex items-center mb-2"><PawPrint className="mr-2 h-5 w-5 text-primary"/>Animal Details</h3>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                        <p className="text-muted-foreground">Animal:</p><p className="font-medium">{caseData.animal}</p>
                        <p className="text-muted-foreground">Farmer:</p><p className="font-medium">{caseData.farmer}</p>
                        <p className="text-muted-foreground">Status:</p><div>{getStatusBadge(caseData.status)}</div>
                    </div>
                </div>
                <Separator />

                {/* Symptoms */}
                <div>
                    <h3 className="text-lg font-semibold mb-2">Symptoms Summary</h3>
                    <p className="text-sm text-muted-foreground bg-secondary p-3 rounded-md">{caseData.symptoms}</p>
                </div>
                <Separator />
                
                {/* AI Analysis */}
                <div className="space-y-2">
                     <h3 className="text-lg font-semibold flex items-center mb-2"><Stethoscope className="mr-2 h-5 w-5 text-primary"/>AI Diagnosis</h3>
                    <p className="text-sm text-muted-foreground bg-blue-50 border border-blue-200 p-3 rounded-md">{caseData.details.aiDiagnosis}</p>
                </div>
                
                 <div className="space-y-2">
                     <h3 className="text-lg font-semibold flex items-center mb-2"><Pill className="mr-2 h-5 w-5 text-primary"/>Suggested Medicines</h3>
                    <p className="text-sm text-muted-foreground bg-green-50 border border-green-200 p-3 rounded-md">{caseData.details.suggestedMedicines}</p>
                </div>
                <Separator />

                {/* Doctor Assignment */}
                <div>
                    <h3 className="text-lg font-semibold mb-2">Assign Veterinarian</h3>
                    {caseData.assignedDoctor ? (
                        <p className="font-medium text-primary">{caseData.assignedDoctor}</p>
                    ) : (
                        <Select onValueChange={(value) => onAssignDoctor(caseData.id, value)}>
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
                <Separator />
                
                {/* Doctor Notes */}
                <div className="space-y-2">
                    <h3 className="text-lg font-semibold flex items-center mb-2"><BookText className="mr-2 h-5 w-5 text-primary"/>Doctor Notes</h3>
                    <Textarea placeholder="Add notes here..." defaultValue={caseData.details.doctorNotes}/>
                </div>
                
                 {/* Upload Photos */}
                <div className="space-y-2">
                    <h3 className="text-lg font-semibold flex items-center mb-2"><Upload className="mr-2 h-5 w-5 text-primary"/>Upload Additional Photos</h3>
                    <Input type="file" className="text-sm"/>
                </div>

                <Button className="w-full">Save Changes</Button>

            </CardContent>
        </Card>
    );
}

