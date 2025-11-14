import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FilePlus2, History, Map, ArrowRight } from "lucide-react";
import Image from "next/image";

const quickLinks = [
  {
    title: "New Diagnosis",
    description: "Start a new diagnosis by symptoms or image.",
    href: "/dashboard/diagnosis",
    icon: FilePlus2,
  },
  {
    title: "View Case History",
    description: "Check the status and details of past cases.",
    href: "/dashboard/history",
    icon: History,
  },
  {
    title: "Find Nearby Vets",
    description: "Locate veterinary services in your area.",
    href: "/dashboard/map",
    icon: Map,
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Welcome back, Farmer!
        </h1>
        <p className="text-muted-foreground">
          Here&apos;s a quick overview of your livestock health management.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {quickLinks.map((link) => (
          <Card key={link.title} className="flex flex-col justify-between hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-md">
                   <link.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle>{link.title}</CardTitle>
                  <CardDescription>{link.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Link href={link.href}>
                <Button variant="outline" className="w-full">
                  Go to {link.title} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <Card className="overflow-hidden">
        <div className="grid md:grid-cols-2">
            <CardHeader className="flex flex-col justify-center">
                <CardTitle className="text-2xl font-headline">Protect Your Herd</CardTitle>
                <CardDescription>Learn about common diseases and preventive care to keep your livestock healthy and productive.</CardDescription>
                 <Link href="/dashboard/diseases" className="mt-4">
                    <Button>
                        Explore Disease Info
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
            </CardHeader>
            <div className="relative h-64 md:h-full">
              <Image
                src="https://picsum.photos/seed/cow1/600/400"
                alt="Healthy cow"
                fill
                className="object-cover"
                data-ai-hint="cow field"
              />
            </div>
        </div>
      </Card>

    </div>
  );
}
