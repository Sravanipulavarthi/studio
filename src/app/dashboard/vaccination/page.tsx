
"use client";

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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { vaccinationReminders as initialReminders, alerts } from "@/lib/data";
import { PlusCircle, AlertTriangle, Info, Calendar as CalendarIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

type Reminder = typeof initialReminders[0];

export default function VaccinationPage() {
  const [reminders, setReminders] = useState(initialReminders);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newReminder, setNewReminder] = useState({
    animalId: "",
    animalSpecies: "",
    vaccine: "",
    dueDate: new Date(),
  });
  const { toast } = useToast();

  const getStatusVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case "overdue":
        return "destructive";
      case "due":
        return "secondary";
      case "upcoming":
        return "default";
      default:
        return "outline";
    }
  };

  const handleAddReminder = () => {
    if (!newReminder.animalId || !newReminder.animalSpecies || !newReminder.vaccine || !newReminder.dueDate) {
        toast({
            variant: "destructive",
            title: "Missing Information",
            description: "Please fill out all fields to add a reminder.",
        });
        return;
    }
    const newEntry: Reminder = {
      id: `VAC${reminders.length + 1}`,
      animalId: `${newReminder.animalSpecies} - ${newReminder.animalId}`,
      vaccine: newReminder.vaccine,
      dueDate: format(newReminder.dueDate, "yyyy-MM-dd"),
      status: "Upcoming",
    };
    setReminders([...reminders, newEntry]);
    toast({
        title: "Reminder Added",
        description: `Vaccination reminder for ${newEntry.animalId} has been set.`,
    });
    setIsDialogOpen(false);
    setNewReminder({ animalId: "", animalSpecies: "", vaccine: "", dueDate: new Date() });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-headline">
              Vaccination Reminders
            </CardTitle>
            <CardDescription>
              Manage and track vaccination schedules for your livestock.
            </CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Reminder
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Vaccination Reminder</DialogTitle>
                <DialogDescription>
                  Set a new reminder for your livestock.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="animal-name" className="text-right">
                    Animal Name
                  </Label>
                  <Input
                    id="animal-name"
                    placeholder="e.g., Bessie"
                    className="col-span-3"
                    value={newReminder.animalId}
                    onChange={(e) => setNewReminder({ ...newReminder, animalId: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="animal-species" className="text-right">
                    Species
                  </Label>
                   <Select onValueChange={(value) => setNewReminder({ ...newReminder, animalSpecies: value })}>
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select a species" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Cow">Cow</SelectItem>
                        <SelectItem value="Goat">Goat</SelectItem>
                        <SelectItem value="Buffalo">Buffalo</SelectItem>
                        <SelectItem value="Sheep">Sheep</SelectItem>
                      </SelectContent>
                    </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="vaccine-name" className="text-right">
                    Vaccine
                  </Label>
                  <Input
                    id="vaccine-name"
                    placeholder="e.g., FMD Vaccine"
                    className="col-span-3"
                    value={newReminder.vaccine}
                    onChange={(e) => setNewReminder({ ...newReminder, vaccine: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="due-date" className="text-right">
                    Due Date
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "col-span-3 justify-start text-left font-normal",
                          !newReminder.dueDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {newReminder.dueDate ? format(newReminder.dueDate, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={newReminder.dueDate}
                        onSelect={(date) => setNewReminder({ ...newReminder, dueDate: date || new Date() })}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={handleAddReminder}>Save Reminder</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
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
              {reminders.map((reminder) => (
                <TableRow key={reminder.id}>
                  <TableCell className="font-medium">
                    {reminder.animalId}
                  </TableCell>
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
      
      <Card>
        <CardHeader>
            <CardTitle>Relevant Health Alerts</CardTitle>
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
    </div>
  );
}
