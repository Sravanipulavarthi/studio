
"use client";

import { useState, useRef } from "react";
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
import { cases, doctors, CaseStatus } from "@/lib/data";
import { PawPrint, Stethoscope, Lightbulb, Pill, BookText, Upload, X, BrainCircuit, Loader2, Utensils, UserPlus, MessageSquare, Route, MapPin, AlertTriangle, Camera, Check, XCircle } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { analyzeAnimalImage } from "@/ai/flows/animal-image-analysis";
import { DoctorProfileDialog } from "@/components/doctor-profile-dialog";
import { CaseChat } from "@/components/case-chat";
import { cn } from "@/lib/utils";

type Case = (typeof cases)[0];
type Doctor = (typeof doctors)[0];

interface CaseDetailsSidebarProps {
  caseData: Case;
  doctors: Doctor[];
  onClose: () => void;
  onAssignDoctor: (caseId: string, doctorName: string) => void;
  onUpdateStatus: (caseId: string, newStatus: CaseStatus, updates?: Partial<Case>) => void;
}

export function CaseDetailsSidebar({ caseData, doctors, onClose, onAssignDoctor, onUpdateStatus }: CaseDetailsSidebarProps) {
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<string | null>(null);
    const [previewImage, setPreviewImage] = useState<string | null>(null);
    const [imageDataUri, setImageDataUri] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { toast } = useToast();
    const [isDoctorDialogOpen, setIsDoctorDialogOpen] = useState(false);
    
    const getStatusBadge = (status: string) => {
        switch (status) {
            case "Open": return <Badge variant="destructive">Open</Badge>;
            case "In Progress": return <Badge variant="secondary">In Progress</Badge>;
            case "Closed": return <Badge>Closed</Badge>;
            case "Rejected": return <Badge variant="destructive">Rejected</Badge>;
            default: return <Badge variant="outline">{status}</Badge>;
        }
    };
    
    const getPriorityBadge = (priority: string) => {
        switch (priority) {
            case "High": return <Badge variant="destructive" className="gap-1"><AlertTriangle className="h-3 w-3"/>High</Badge>;
            case "Medium": return <Badge variant="secondary" className="bg-yellow-400 text-black gap-1"><AlertTriangle className="h-3 w-3"/>Medium</Badge>;
            case "Low": return <Badge variant="outline" className="gap-1"><AlertTriangle className="h-3 w-3"/>Low</Badge>;
            default: return <Badge variant="outline">{priority}</Badge>;
        }
    }

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
          setAnalysisResult(null);
          const reader = new FileReader();
          reader.onload = (e) => {
            const dataUri = e.target?.result as string;
            setPreviewImage(dataUri);
            setImageDataUri(dataUri);
          };
          reader.readAsDataURL(file);
        }
    };

    const handleAnalyzeImage = async () => {
        if (!imageDataUri) {
            toast({
                variant: "destructive",
                title: "No Image Selected",
                description: "Please choose an image to analyze.",
            });
            return;
        }

        setIsAnalyzing(true);
        setAnalysisResult(null);

        try {
            const response = await analyzeAnimalImage({ animalPhotoDataUri: imageDataUri });
            setAnalysisResult(response.suggestedDiseases);
            toast({
                title: "Analysis Complete",
                description: "AI has provided its suggestions.",
            })
        } catch (error) {
            console.error("AI analysis failed:", error);
            toast({
                variant: "destructive",
                title: "Analysis Failed",
                description: "Could not analyze the image. Please try again.",
            });
        } finally {
            setIsAnalyzing(false);
        }
    };
    
    const handleSelectDoctor = (doctor: Doctor) => {
        onAssignDoctor(caseData.id, doctor.name);
        setIsDoctorDialogOpen(false);
    };

    const handleAcceptCase = () => {
        onUpdateStatus(caseData.id, 'Accepted');
        toast({ title: "Case Accepted", description: "You can now start the treatment process." });
    }

    const handleRejectCase = () => {
        onUpdateStatus(caseData.id, 'Rejected', { assignedDoctor: null, status: 'Open' });
        toast({ variant: "destructive", title: "Case Rejected", description: "The case has been returned to the assignment pool." });
        onClose();
    }

    const handleCompleteCase = () => {
        onUpdateStatus(caseData.id, 'Completed');
        toast({ title: "Case Completed", description: "The case has been marked as resolved." });
    }

    const currentStepIndex = caseData.timeline.indexOf(caseData.currentStatus);

    return (
        <>
            <DoctorProfileDialog
                open={isDoctorDialogOpen}
                onOpenChange={setIsDoctorDialogOpen}
                doctors={doctors}
                onSelectDoctor={handleSelectDoctor}
            />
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
                    {/* Doctor Actions */}
                    {caseData.currentStatus === "Assigned" && (
                         <>
                            <div className="flex gap-2">
                                <Button onClick={handleAcceptCase} className="w-full"><Check className="mr-2 h-4 w-4"/> Accept Case</Button>
                                <Button onClick={handleRejectCase} variant="destructive" className="w-full"><XCircle className="mr-2 h-4 w-4"/> Reject Case</Button>
                            </div>
                            <Separator />
                         </>
                    )}
                    
                    {/* Animal Details */}
                    <div>
                        <h3 className="text-lg font-semibold flex items-center mb-2"><PawPrint className="mr-2 h-5 w-5 text-primary"/>Animal Details</h3>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                            <p className="text-muted-foreground">Animal:</p><p className="font-medium">{caseData.animal}</p>
                            <p className="text-muted-foreground">Farmer:</p><p className="font-medium">{caseData.farmer}</p>
                            <p className="text-muted-foreground">Location:</p><p className="font-medium flex items-center gap-1"><MapPin className="h-3 w-3"/>{caseData.location}</p>
                            <p className="text-muted-foreground">Status:</p><div>{getStatusBadge(caseData.status)}</div>
                            <p className="text-muted-foreground">Priority:</p><div>{getPriorityBadge(caseData.priority)}</div>
                        </div>
                    </div>
                    <Separator />
                    
                    {caseData.imageUrl && (
                        <>
                            <div>
                                <h3 className="text-lg font-semibold mb-2">Uploaded Image</h3>
                                <div className="relative h-40 w-full rounded-lg overflow-hidden">
                                <Image src={caseData.imageUrl} alt="Uploaded by farmer" fill className="object-cover"/>
                                </div>
                            </div>
                            <Separator />
                        </>
                    )}


                    {/* Symptoms */}
                    <div>
                        <h3 className="text-lg font-semibold mb-2">Symptoms Summary</h3>
                        <p className="text-sm text-muted-foreground bg-secondary p-3 rounded-md">{caseData.symptoms}</p>
                    </div>
                    <Separator />
                    
                    {/* Case Discussion */}
                    {caseData.assignedDoctor && (
                        <>
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold flex items-center mb-2">
                                    <MessageSquare className="mr-2 h-5 w-5 text-primary"/>
                                    Case Discussion
                                    <Badge variant="outline" className="ml-2">Premium</Badge>
                                </h3>
                                <CaseChat 
                                    caseId={caseData.id}
                                    doctorName={caseData.assignedDoctor}
                                    farmerName={caseData.farmer}
                                />
                            </div>
                            <Separator />
                        </>
                    )}

                     {/* Update Status */}
                    {caseData.assignedDoctor && caseData.status !== "Closed" && (
                         <>
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold flex items-center mb-2">
                                    <Route className="mr-2 h-5 w-5 text-primary"/>
                                    Update Case Progress
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {caseData.timeline.map((status, index) => (
                                        <Button
                                            key={status}
                                            variant={caseData.currentStatus === status ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => onUpdateStatus(caseData.id, status)}
                                            disabled={index <= currentStepIndex || caseData.currentStatus === 'Assigned'}
                                            className={cn(index < currentStepIndex && "border-green-500 text-green-600")}
                                        >
                                            {status}
                                        </Button>
                                    ))}
                                </div>
                            </div>
                            <Separator />
                         </>
                    )}

                    {/* AI Analysis */}
                    <div className="space-y-2">
                        <h3 className="text-lg font-semibold flex items-center mb-2"><Stethoscope className="mr-2 h-5 w-5 text-primary"/>AI Diagnosis</h3>
                        <p className="text-sm text-muted-foreground bg-blue-50 border border-blue-200 p-3 rounded-md">{caseData.details.aiDiagnosis}</p>
                    </div>
                    
                    {caseData.details.aiFoodRecommendation && (
                        <div className="space-y-2">
                            <h3 className="text-lg font-semibold flex items-center mb-2"><Utensils className="mr-2 h-5 w-5 text-primary"/>AI Food Recommendation</h3>
                            <p className="text-sm text-muted-foreground bg-orange-50 border border-orange-200 p-3 rounded-md">{caseData.details.aiFoodRecommendation}</p>
                        </div>
                    )}

                    {/* Doctor Notes */}
                    <div className="space-y-2">
                        <h3 className="text-lg font-semibold flex items-center mb-2"><BookText className="mr-2 h-5 w-5 text-primary"/>Add Treatment Notes</h3>
                        <Textarea placeholder="Add notes here..." defaultValue={caseData.details.doctorNotes}/>
                    </div>

                    <div className="space-y-2">
                         <h3 className="text-lg font-semibold flex items-center mb-2"><Pill className="mr-2 h-5 w-5 text-primary"/>Upload Prescription</h3>
                         <Button variant="outline" className="w-full">
                            <Camera className="mr-2 h-4 w-4"/>
                             Upload from Camera
                         </Button>
                    </div>

                    <Separator />

                    {/* Doctor Assignment */}
                    <div>
                        <h3 className="text-lg font-semibold mb-2">Assign Veterinarian</h3>
                        {caseData.assignedDoctor ? (
                            <p className="font-medium text-primary">{caseData.assignedDoctor}</p>
                        ) : (
                            <Button onClick={() => setIsDoctorDialogOpen(true)} className="w-full">
                                <UserPlus className="mr-2 h-4 w-4" />
                                Find and Assign Doctor
                            </Button>
                        )}
                    </div>
                    <Separator />
                    
                    
                    {/* Upload Photos & AI Analysis */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold flex items-center mb-2"><Upload className="mr-2 h-5 w-5 text-primary"/>Analyze Additional Photos</h3>
                        <Input type="file" ref={fileInputRef} className="text-sm" accept="image/*" onChange={handleImageChange}/>
                        {previewImage && (
                            <div className="mt-2 flex flex-col items-center">
                                <Image src={previewImage} alt="Preview" width={150} height={150} className="rounded-md object-cover" />
                            </div>
                        )}
                        <Button className="w-full" onClick={handleAnalyzeImage} disabled={isAnalyzing || !previewImage}>
                            {isAnalyzing ? (
                                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</>
                            ) : (
                                <><BrainCircuit className="mr-2 h-4 w-4" /> Analyze with AI</>
                            )}
                        </Button>
                        {analysisResult && (
                            <div className="mt-4 space-y-2">
                                <h4 className="font-semibold text-primary">AI Image Analysis Results:</h4>
                                <p className="text-sm p-3 bg-secondary rounded-md">{analysisResult}</p>
                            </div>
                        )}
                    </div>

                    <Button className="w-full" onClick={handleCompleteCase} disabled={caseData.currentStatus !== 'Visited'}>Complete Case</Button>

                </CardContent>
            </Card>
        </>
    );
}
