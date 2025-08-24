'use client';

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from 'react';

const pets = [
  { name: 'Ballard Pet', location: 'Ballard', address: '2208 NW Market St, Seattle, WA 98107' },
  { name: 'Denny Triangle Pet', location: 'Denny Triangle', address: '101 Westlake Ave N, Seattle, WA 98109' },
  { name: 'West Seattle Pet', location: 'West Seattle', address: '4452 Fauntleroy Way SW, Seattle, WA 98126' },
];

export default function LocationMap() {
  const [selectedPet, setSelectedPet] = useState(pets[0]);

  const handlePetChange = (value: string) => {
    const pet = pets.find(p => p.name === value);
    if (pet) {
      setSelectedPet(pet);
    }
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle>CivicPets Locations</CardTitle>
        <CardDescription>Find our digital friends around the city.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Select onValueChange={handlePetChange} defaultValue={selectedPet.name}>
            <SelectTrigger className="w-full sm:w-[280px]">
              <SelectValue placeholder="Select a Pet" />
            </SelectTrigger>
            <SelectContent>
              {pets.map(pet => (
                <SelectItem key={pet.name} value={pet.name}>
                  {pet.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="relative h-96 w-full lg:h-[500px] rounded-lg overflow-hidden border">
          <Image
            src="https://placehold.co/800x600.png"
            alt="Map showing location of CivicPet"
            layout="fill"
            objectFit="cover"
            data-ai-hint="city map"
          />
           <div className="absolute top-1/4 left-1/4">
             <MapPin className="h-8 w-8 text-primary drop-shadow-lg" />
           </div>
           <div className="absolute top-1/2 right-1/4">
             <MapPin className="h-8 w-8 text-chart-2 drop-shadow-lg" />
           </div>
           <div className="absolute bottom-1/4 left-1/2">
             <MapPin className="h-8 w-8 text-chart-4 drop-shadow-lg" />
           </div>
        </div>
      </CardContent>
      <CardFooter className="border-t p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 w-full">
          <div className="flex items-center gap-3">
            <MapPin className="h-6 w-6 text-primary" />
            <div>
              <p className="font-semibold">{selectedPet.location}</p>
              <p className="text-sm text-muted-foreground">{selectedPet.address}</p>
            </div>
          </div>
          <Button>
            <Navigation className="mr-2 h-4 w-4" />
            Get Directions
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
