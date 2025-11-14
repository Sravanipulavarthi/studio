import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { alerts } from "@/lib/data";
import { AlertTriangle, Info } from "lucide-react";

export default function AlertsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Health Alerts & Advisories</CardTitle>
        <CardDescription>
          Stay informed about potential disease outbreaks and other important news in your region.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {alerts.map((alert) => (
            <Alert key={alert.id} variant={alert.severity === 'high' ? 'destructive' : 'default'}>
                {alert.severity === 'high' ? (
                    <AlertTriangle className="h-4 w-4" />
                ) : (
                    <Info className="h-4 w-4" />
                )}
                <AlertTitle className="flex justify-between items-center">
                    <span>{alert.title}</span>
                    <span className="text-xs font-normal text-muted-foreground">{alert.date}</span>
                </AlertTitle>
                <AlertDescription>
                    {alert.message}
                </AlertDescription>
            </Alert>
        ))}
        {alerts.length === 0 && (
            <div className="text-center py-10 text-muted-foreground">
                <p>No active alerts at the moment.</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
