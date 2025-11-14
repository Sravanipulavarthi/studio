import { DiagnosisForm } from "./components/diagnosis-form";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

export default function DiagnosisPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">
            New Diagnosis & Doctor Booking
          </CardTitle>
          <CardDescription>
            Describe the symptoms, upload an image of the animal, or use your
            voice. Our AI will analyze the information and suggest a course of
            action.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DiagnosisForm />
        </CardContent>
      </Card>
    </div>
  );
}
