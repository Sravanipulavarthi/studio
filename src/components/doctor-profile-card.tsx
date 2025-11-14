
import Image from "next/image";
import { doctors } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MapPin, GraduationCap, Briefcase, CheckCircle } from "lucide-react";

type Doctor = (typeof doctors)[0];

interface DoctorProfileCardProps {
  doctor: Doctor;
  onSelect: (doctor: Doctor) => void;
}

export function DoctorProfileCard({ doctor, onSelect }: DoctorProfileCardProps) {
  const isAvailable = doctor.availability === "Available";

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg">
      <CardHeader className="flex flex-row items-start bg-muted/50 gap-4 p-4">
        <div className="relative">
          <Image
            src={doctor.photoUrl}
            alt={doctor.name}
            width={80}
            height={80}
            className="rounded-full border-4 border-background"
          />
          <span
            className={`absolute bottom-1 right-1 block h-4 w-4 rounded-full border-2 border-background ${
              isAvailable ? "bg-green-500" : "bg-yellow-500"
            }`}
            title={`Status: ${doctor.availability}`}
          />
        </div>
        <div className="flex-grow">
          <CardTitle className="text-lg">{doctor.name}</CardTitle>
          <CardDescription className="text-sm flex items-center gap-2 mt-1">
            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" /> {doctor.rating}
            <span className="text-muted-foreground">({doctor.resolvedCases} cases)</span>
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-3 text-sm">
        <div className="flex items-center text-muted-foreground">
          <MapPin className="h-4 w-4 mr-2 text-primary" />
          <span>{doctor.distance} away</span>
        </div>
        <div className="flex items-center text-muted-foreground">
          <GraduationCap className="h-4 w-4 mr-2 text-primary" />
          <span>{doctor.specialization}</span>
        </div>
        <div className="flex items-center text-muted-foreground">
          <Briefcase className="h-4 w-4 mr-2 text-primary" />
          <span>Experienced with: {doctor.experience}</span>
        </div>
        
        <Button onClick={() => onSelect(doctor)} disabled={!isAvailable} className="w-full mt-4">
          <CheckCircle className="mr-2 h-4 w-4"/>
          Assign to this Case
        </Button>
      </CardContent>
    </Card>
  );
}
