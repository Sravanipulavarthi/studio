import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DiagnosisForm } from "../diagnosis/components/diagnosis-form";
import ManualAssignment from "../assignment/page";

export default function DoctorsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Doctor Assignment</CardTitle>
          <CardDescription>
            Manage automatic and manual veterinarian assignments for your cases.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="auto" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="auto">Auto Assignment (New Diagnosis)</TabsTrigger>
              <TabsTrigger value="manual">Manual Assignment</TabsTrigger>
            </TabsList>
            <TabsContent value="auto" className="mt-6">
                <Card>
                    <CardHeader>
                        <CardTitle>New AI-Powered Diagnosis</CardTitle>
                        <CardDescription>Describe symptoms to get a diagnosis and automatically assign a vet.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <DiagnosisForm />
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="manual" className="mt-6">
                 <ManualAssignment />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
