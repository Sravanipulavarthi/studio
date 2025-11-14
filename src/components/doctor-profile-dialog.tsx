
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { doctors } from "@/lib/data";
import { DoctorProfileCard } from "./doctor-profile-card";
import { PawPrint } from "lucide-react";

type Doctor = (typeof doctors)[0];

interface DoctorProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  doctors: Doctor[];
  onSelectDoctor: (doctor: Doctor) => void;
}

export function DoctorProfileDialog({
  open,
  onOpenChange,
  doctors,
  onSelectDoctor,
}: DoctorProfileDialogProps) {
  const availableDoctors = doctors.filter(d => d.availability === "Available");
  const busyDoctors = doctors.filter(d => d.availability === "Busy");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="flex items-center text-2xl">
            <PawPrint className="mr-2 h-6 w-6 text-primary"/>
            Select a Veterinarian
          </DialogTitle>
          <DialogDescription>
            Choose the best available doctor for this case based on their profile.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[70vh] p-1">
          <div className="p-4 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-green-600 mb-3">Available Doctors</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {availableDoctors.map((doctor) => (
                  <DoctorProfileCard
                    key={doctor.id}
                    doctor={doctor}
                    onSelect={onSelectDoctor}
                  />
                ))}
              </div>
               {availableDoctors.length === 0 && <p className="text-muted-foreground text-center py-4">No doctors are currently available.</p>}
            </div>
             <div>
              <h3 className="text-lg font-semibold text-yellow-600 mb-3">Busy Doctors</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {busyDoctors.map((doctor) => (
                  <DoctorProfileCard
                    key={doctor.id}
                    doctor={doctor}
                    onSelect={onSelectDoctor}
                  />
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
