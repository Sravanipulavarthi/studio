
"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Search } from "lucide-react";
import { diseases as allDiseases } from "@/lib/data";

export default function DiseasesPage() {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredDiseases = allDiseases.filter(disease => 
        disease.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        disease.symptoms.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Animal Disease Information</CardTitle>
          <CardDescription>
            Search for information about common livestock diseases, their symptoms, and treatments.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    placeholder="Search for a disease (e.g., FMD, Mastitis)" 
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="pt-6">
            <Accordion type="single" collapsible className="w-full">
                {filteredDiseases.map((disease) => (
                    <AccordionItem value={disease.id} key={disease.id}>
                        <AccordionTrigger className="text-lg font-semibold">{disease.name}</AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-2 text-base">
                            <div className="relative h-40 w-full rounded-lg overflow-hidden mb-4">
                                <Image 
                                    src={disease.imageUrl}
                                    alt={`Image of ${disease.name}`}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={disease.imageHint}
                                />
                            </div>
                            <div>
                                <h4 className="font-bold text-primary">Symptoms:</h4>
                                <p>{disease.symptoms}</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-primary">Treatment:</h4>
                                <p>{disease.treatment}</p>
                            </div>
                             <div>
                                <h4 className="font-bold text-primary">Prevention:</h4>
                                <p>{disease.prevention}</p>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
            {filteredDiseases.length === 0 && (
                <p className="text-center text-muted-foreground py-8">No diseases found matching your search.</p>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
