"use client";

import { useState, useRef } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  autoDoctorBooking,
  AutoDoctorBookingOutput,
} from "@/ai/flows/auto-doctor-booking";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Mic, Upload, Stethoscope, Lightbulb, UserCheck, Loader2 } from "lucide-react";
import Image from "next/image";

const formSchema = z.object({
  symptomDescription: z
    .string()
    .min(10, { message: "Please describe the symptoms in at least 10 characters." }),
  animalImage: z.any().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function DiagnosisForm() {
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AutoDoctorBookingOutput | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [imageDataUri, setImageDataUri] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      symptomDescription: "",
    },
  });

  const handleVoiceInput = () => {
    // This is a mock implementation. A real implementation would use the Web Speech API.
    setIsListening(true);
    toast({ title: "Listening...", description: "Please describe the symptoms." });
    setTimeout(() => {
      const mockTranscript = "The cow has a high fever, is not eating, and has blisters on its tongue.";
      form.setValue("symptomDescription", mockTranscript);
      setIsListening(false);
      toast({ title: "Voice input captured", description: "Symptoms have been added to the form." });
    }, 3000);
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUri = e.target?.result as string;
        setPreviewImage(dataUri);
        setImageDataUri(dataUri);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await autoDoctorBooking({
        symptomDescription: data.symptomDescription,
        animalImageDataUri: imageDataUri || undefined,
      });
      setResult(response);
    } catch (error) {
      console.error("AI booking failed:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to get diagnosis. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="symptomDescription"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-lg">Symptom Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., high fever, loss of appetite, skin rashes..."
                    className="min-h-[120px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex items-center gap-4">
             <Button type="button" variant="outline" onClick={handleVoiceInput} disabled={isListening}>
              {isListening ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Listening...
                </>
              ) : (
                <>
                  <Mic className="mr-2 h-4 w-4" />
                  Record Voice
                </>
              )}
            </Button>
          </div>

          <FormItem>
             <FormLabel className="text-lg">Upload Animal Image (Optional)</FormLabel>
             <div className="flex items-center gap-4">
                <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="mr-2 h-4 w-4" />
                    Choose Image
                </Button>
                <Input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageChange}
                />
             </div>
          </FormItem>
          
          {previewImage && (
            <div className="mt-4">
              <p className="font-medium mb-2">Image Preview:</p>
              <Image
                src={previewImage}
                alt="Animal preview"
                width={200}
                height={150}
                className="rounded-md object-cover"
              />
            </div>
          )}


          <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              "Get Diagnosis & Book Doctor"
            )}
          </Button>
        </form>
      </Form>

      {result && (
        <Card className="mt-8 animate-in fade-in-50">
          <CardHeader>
            <CardTitle className="text-xl font-headline">AI Analysis Result</CardTitle>
            <CardDescription>
              Based on the provided information, here is our assessment and recommendation.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-secondary rounded-lg">
                <h3 className="font-semibold flex items-center mb-2"><Stethoscope className="mr-2 h-5 w-5 text-primary"/>Diagnosis</h3>
                <p>{result.diagnosis}</p>
            </div>
            <div className="p-4 bg-secondary rounded-lg">
                <h3 className="font-semibold flex items-center mb-2"><Lightbulb className="mr-2 h-5 w-5 text-primary"/>Suggested Treatment</h3>
                <p>{result.suggestedTreatment}</p>
            </div>
             <div className="p-4 bg-destructive/10 text-destructive-foreground border-l-4 border-destructive rounded-lg">
                <h3 className="font-semibold flex items-center mb-2">
                    Severity Assessment: <span className="ml-2 font-bold uppercase">{result.severityAssessment}</span>
                </h3>
                <p>A veterinarian has been contacted based on the severity.</p>
            </div>
            <div className="p-4 bg-primary/10 rounded-lg">
                <h3 className="font-semibold flex items-center mb-2"><UserCheck className="mr-2 h-5 w-5 text-primary"/>Assigned Veterinarian</h3>
                <p className="whitespace-pre-wrap">{result.veterinarianContactInfo}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
