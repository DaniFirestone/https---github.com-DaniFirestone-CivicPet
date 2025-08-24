import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation } from 'lucide-react';

export default function LocationMap() {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle>CivicPet's Location</CardTitle>
        <CardDescription>Find our digital friend at City Hall Plaza.</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative h-96 w-full lg:h-[500px]">
          <Image
            src="https://placehold.co/800x600.png"
            alt="Map showing location of CivicPet"
            layout="fill"
            objectFit="cover"
            data-ai-hint="city map"
          />
        </div>
      </CardContent>
      <div className="p-6 border-t">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            <div>
              <p className="font-semibold">City Hall Plaza</p>
              <p className="text-sm text-muted-foreground">123 Main Street, Metropolis</p>
            </div>
          </div>
          <Button>
            <Navigation className="mr-2 h-4 w-4" />
            Get Directions
          </Button>
        </div>
      </div>
    </Card>
  );
}
