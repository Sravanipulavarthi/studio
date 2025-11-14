import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { PhoneMissed, MessageSquare, Mail } from "lucide-react";

export default function SupportPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Support & Contact Information</CardTitle>
          <CardDescription>
            Get help and find information on how to use our services.
          </CardDescription>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
            <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-md">
                    <PhoneMissed className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Missed Call Support System</CardTitle>
            </div>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-4">
          <p>
            For farmers without a smartphone or internet access, we offer a simple missed call service to report symptoms.
          </p>
          <ol className="list-decimal list-inside space-y-2">
            <li>Give a missed call to our dedicated number: <strong className="text-foreground">+91-800-555-0199</strong>.</li>
            <li>You will receive an automated call back.</li>
            <li>Follow the instructions to record the animal's symptoms in your local language (Telugu/Hindi supported).</li>
            <li>Our system will process the information and a veterinarian will contact you if necessary.</li>
          </ol>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-md">
                    <Mail className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Contact Us</CardTitle>
            </div>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="flex items-center gap-2">
            <strong className="w-20">Support:</strong> 
            <a href="mailto:support@vetconnect.pro" className="text-primary hover:underline">support@vetconnect.pro</a>
          </p>
           <p className="flex items-center gap-2">
            <strong className="w-20">Helpline:</strong> 
            <span className="text-foreground">+91-800-555-0100</span>
          </p>
           <p className="flex items-center gap-2">
            <strong className="w-20">Address:</strong> 
            <span className="text-muted-foreground">123 AgriTech Park, Hyderabad, Telangana, 500081</span>
          </p>
        </CardContent>
      </Card>

    </div>
  );
}
