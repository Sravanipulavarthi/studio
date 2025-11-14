
"use client";

import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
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
import { vaccinationReminders as initialReminders, myLivestock as initialLivestock, alerts } from "@/lib/data";
import { PlusCircle, AlertTriangle, Info, Calendar as CalendarIcon, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

type Reminder = typeof initialReminders[0];
type Livestock = typeof initialLivestock[0];

export default function VaccinationPage() {
  const [reminders, setReminders] = useState(initialReminders);
  const [livestock, setLivestock] = useState(initialLivestock);
  const [newAnimal, setNewAnimal] = useState({ name: "", species: "" });
  const [newReminder, setNewReminder] = useState<{
    animalId: string;
    vaccine: string;
    dueDate: Date | undefined;
  }>({ animalId: "", vaccine: "", dueDate: undefined });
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
  
  const handleAddLivestock = () => {
    if (!newAnimal.name || !newAnimal.species) {
        toast({
            variant: "destructive",
            title: "Missing Information",
            description: "Please fill out all fields to add a new animal.",
        });
        return;
    }
    const newLivestock: Livestock = {
        id: `LIV${livestock.length + 1}`,
        name: newAnimal.name,
        species: newAnimal.species,
    };
    setLivestock([...livestock, newLivestock]);
    toast({
        title: "Livestock Added",
        description: `${newLivestock.name} (${newLivestock.species}) has been added to your list.`,
    });
    setNewAnimal({ name: "", species: "" });
  };

  const handleRemoveLivestock = (id: string) => {
    setLivestock(livestock.filter(animal => animal.id !== id));
    toast({
      title: "Livestock Removed",
      description: "The animal has been removed from your list."
    })
  }

  const handleAddReminder = () => {
    if (!newReminder.animalId || !newReminder.vaccine || !newReminder.dueDate) {
        toast({
            variant: "destructive",
            title: "Missing Information",
            description: "Please select an animal, vaccine, and due date.",
        });
        return;
    }
    const animal = livestock.find(l => l.id === newReminder.animalId);
    if (!animal) return;

    const newEntry: Reminder = {
      id: `VAC${reminders.length + 1}`,
      animalId: `${animal.species} - ${animal.name}`,
      vaccine: newReminder.vaccine,
      dueDate: format(newReminder.dueDate, "yyyy-MM-dd"),
      status: "Upcoming",
    };
    setReminders([...reminders, newEntry]);
    toast({
        title: "Reminder Added",
        description: `Vaccination reminder for ${newEntry.animalId} has been set.`,
    });
    setNewReminder({ animalId: "", vaccine: "", dueDate: undefined });
  };

  return (
    <div className="space-y-6">
        <div className="grid lg:grid-cols-2 gap-6">
            {/* My Livestock Card */}
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">My Livestock</CardTitle>
                    <CardDescription>Add and manage your animals here.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="animal-name">Name</Label>
                        <Input id="animal-name" placeholder="e.g., Bessie" value={newAnimal.name} onChange={(e) => setNewAnimal({...newAnimal, name: e.target.value})} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="animal-species">Species</Label>
                        <Select onValueChange={(value) => setNewAnimal({ ...newAnimal, species: value })} value={newAnimal.species}>
                          <SelectTrigger>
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
                </CardContent>
                <CardFooter>
                    <Button onClick={handleAddLivestock}><PlusCircle className="mr-2 h-4 w-4" /> Add Livestock</Button>
                </CardFooter>
                
                {livestock.length > 0 && (
                    <CardContent>
                        <h3 className="font-semibold mb-2">Your Animals</h3>
                        <div className="border rounded-md">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Species</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {livestock.map(animal => (
                                    <TableRow key={animal.id}>
                                        <TableCell>{animal.name}</TableCell>
                                        <TableCell>{animal.species}</TableCell>
                                        <TableCell className="text-right">
                                          <Button variant="ghost" size="icon" onClick={() => handleRemoveLivestock(animal.id)}>
                                            <Trash2 className="h-4 w-4 text-destructive"/>
                                          </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        </div>
                    </CardContent>
                )}
            </Card>

            {/* Set Vaccination Reminder Card */}
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Set Vaccination Reminder</CardTitle>
                    <CardDescription>Set a new reminder for your animals.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="space-y-2">
                        <Label>Animal</Label>
                        <Select onValueChange={(value) => setNewReminder({ ...newReminder, animalId: value })}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select an animal" />
                          </SelectTrigger>
                          <SelectContent>
                            {livestock.length === 0 ? (
                                <SelectItem value="-" disabled>Add a livestock first</SelectItem>
                            ) : livestock.map(animal => (
                                <SelectItem key={animal.id} value={animal.id}>{animal.name} ({animal.species})</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="vaccine-name">Vaccine Name</Label>
                        <Input id="vaccine-name" placeholder="e.g., FMD Vaccine" value={newReminder.vaccine} onChange={(e) => setNewReminder({ ...newReminder, vaccine: e.target.value })}/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="due-date">Reminder Date</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                            <Button
                                variant={"outline"}
                                className={cn(
                                "w-full justify-start text-left font-normal",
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
                                onSelect={(date) => setNewReminder({ ...newReminder, dueDate: date })}
                                initialFocus
                            />
                            </PopoverContent>
                        </Popover>
                    </div>
                </CardContent>
                <CardFooter>
                     <Button onClick={handleAddReminder} className="w-full">Set Reminder</Button>
                </CardFooter>
            </Card>
        </div>
      
      <Card>
        <CardHeader>
            <CardTitle>Vaccination Schedule & Alerts</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-4 mb-6">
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
                    <div className="text-center py-4 text-muted-foreground">
                        <p>No active alerts at the moment.</p>
                    </div>
                )}
            </div>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Animal</TableHead>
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
                 {reminders.length === 0 && (
                     <TableRow>
                        <TableCell colSpan={4} className="text-center py-10 text-muted-foreground">
                            No vaccination reminders set yet.
                        </TableCell>
                     </TableRow>
                 )}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
