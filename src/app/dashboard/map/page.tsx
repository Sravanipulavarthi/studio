import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { hospitals } from "@/lib/data";
import { MapPin, Phone } from "lucide-react";

export default function MapPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Nearby Veterinarians & Hospitals</CardTitle>
          <CardDescription>
            Find veterinary services in your vicinity. The map below shows locations near you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative h-[400px] w-full rounded-lg overflow-hidden border">
            <Image
              src="https://picsum.photos/seed/map1/1200/400"
              alt="Map of nearby vets"
              layout="fill"
              objectFit="cover"
              data-ai-hint="map road"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <p className="text-white text-lg font-semibold bg-black/50 p-4 rounded-md">Map functionality coming soon</p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {hospitals.map((hospital) => (
            <Card key={hospital.id}>
                <CardHeader>
                    <CardTitle>{hospital.name}</CardTitle>
                    <CardDescription>{hospital.distance} away</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="mr-2 h-4 w-4 flex-shrink-0" />
                        <span>{hospital.location}</span>
                    </div>
                     <div className="flex gap-2">
                        <a href={`tel:${hospital.phone}`} className="w-full">
                            <Button className="w-full">
                                <Phone className="mr-2 h-4 w-4" />
                                Call Now
                            </Button>
                        </a>
                        <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hospital.location)}`} target="_blank" rel="noopener noreferrer" className="w-full">
                            <Button variant="outline" className="w-full">
                                Get Directions
                            </Button>
                        </a>
                     </div>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}
