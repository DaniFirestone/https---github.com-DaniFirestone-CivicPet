import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Hand, ToyBrick, Utensils } from 'lucide-react';
import Link from 'next/link';

export default function ArViewCard() {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle>Live AR View</CardTitle>
      </CardHeader>
      <CardContent className="p-0 relative">
        <Image
          src="https://placehold.co/800x450.png"
          alt="AR view of CivicPet in the city"
          width={800}
          height={450}
          className="w-full h-auto object-cover"
          data-ai-hint="cute robot city"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        
        <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-4">
          <Button variant="secondary" size="lg" className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30">
            <Hand className="mr-2 h-5 w-5" />
            Pat
          </Button>
          <Button variant="secondary" size="lg" className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30">
            <Utensils className="mr-2 h-5 w-5" />
            Feed
          </Button>
          <Link href="/play" passHref>
            <Button asChild variant="secondary" size="lg" className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30">
              <div>
                <ToyBrick className="mr-2 h-5 w-5" />
                Play
              </div>
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
