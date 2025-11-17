
"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cases } from "@/lib/data";

type Case = (typeof cases)[0];

const formSchema = z.object({
  farmer: z.string().min(1, "Farmer name is required."),
  animal: z.string().min(1, "Please select an animal."),
  symptoms: z.string().min(10, "Please describe symptoms in at least 10 characters."),
});

type FormValues = z.infer<typeof formSchema>;

interface CreateCaseDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onCreateCase: (data: FormValues) => void;
}

export function CreateCaseDialog({ open, onOpenChange, onCreateCase }: CreateCaseDialogProps) {
    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            farmer: "",
            animal: "",
            symptoms: "",
        },
    });

    const onSubmit: SubmitHandler<FormValues> = (data) => {
        onCreateCase(data);
        form.reset();
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Create a New Case</DialogTitle>
                <DialogDescription>
                    Fill in the details below to report a new case.
                </DialogDescription>
            </DialogHeader>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                        control={form.control}
                        name="farmer"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Farmer Name</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g., Suresh" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="animal"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Animal</FormLabel>
                                 <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select an animal" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="Cow">Cow</SelectItem>
                                        <SelectItem value="Goat">Goat</SelectItem>
                                        <SelectItem value="Buffalo">Buffalo</SelectItem>
                                        <SelectItem value="Sheep">Sheep</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="symptoms"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Symptoms</FormLabel>
                                <FormControl>
                                    <Textarea placeholder="Describe the animal's symptoms..." {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button type="button" variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="submit">Create Case</Button>
                    </DialogFooter>
                </form>
            </Form>
        </DialogContent>
        </Dialog>
    );
}
