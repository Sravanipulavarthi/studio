
"use client";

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
import { Button } from "@/components/ui/button";
import { vaccinationReminders } from "@/lib/data";
import { PlusCircle } from "lucide-react";

export default function VaccinationPage() {
    const getStatusVariant = (status: string) => {
        switch (status.toLowerCase()) {
            case 'overdue':
                return 'destructive';
            case 'due':
                return 'secondary';
            case 'upcoming':
                return 'default';
            default:
                return 'outline';
        }
    };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle className="text-2xl font-headline">Vaccination Reminders</CardTitle>
            <CardDescription>
            Manage and track vaccination schedules for your livestock.
            </CardDescription>
        </div>
        <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Reminder
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Animal/Herd ID</TableHead>
              <TableHead>Vaccine</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vaccinationReminders.map((reminder) => (
              <TableRow key={reminder.id}>
                <TableCell className="font-medium">{reminder.animalId}</TableCell>
                <TableCell>{reminder.vaccine}</TableCell>
                <TableCell>{reminder.dueDate}</TableCell>
                <TableCell className="text-right">
                  <Badge variant={getStatusVariant(reminder.status)}>
                    {reminder.status}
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
