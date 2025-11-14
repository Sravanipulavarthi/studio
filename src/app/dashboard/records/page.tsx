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
import { Badge } from "@/components/ui/badge";
import { history } from "@/lib/data";

export default function RecordsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Records Dashboard</CardTitle>
        <CardDescription>
          View and manage all past disease reports and case histories.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Case ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Animal</TableHead>
              <TableHead>Diagnosis</TableHead>
              <TableHead>Assigned Vet</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {history.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.id}</TableCell>
                <TableCell>{item.date}</TableCell>
                <TableCell>{item.animal}</TableCell>
                <TableCell>{item.diagnosis}</TableCell>
                <TableCell>{item.vet}</TableCell>
                <TableCell className="text-right">
                  <Badge variant={item.status === 'Resolved' ? 'default' : 'secondary'} className={item.status === 'Resolved' ? 'bg-green-600' : ''}>
                    {item.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
