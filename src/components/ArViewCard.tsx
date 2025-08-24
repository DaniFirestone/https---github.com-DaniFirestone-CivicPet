import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Hand, ToyBrick, Users, Heart } from 'lucide-react';
import Link from 'next/link';

export default function ArViewCard() {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle>Live AR View</CardTitle>
      </CardHeader>
      <CardContent className="p-0 relative">
        <Image
          src="/robot_in_lake.png"
          alt="AR view of CivicPet in a lake"
          width={800}
          height={450}
          className="w-full h-auto object-cover"
          data-ai-hint="cute robot lake"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        
        <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-2 md:gap-4 flex-wrap">
          <Button variant="secondary" size="lg" className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30">
            <Heart className="mr-2 h-5 w-5" />
            Cheer
          </Button>
          <Button variant="secondary" size="lg" className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30">
            <Users className="mr-2 h-5 w-5" />
            Connect
          </Button>
          <Link href="/play" passHref>
            <Button asChild variant="secondary" size="lg" className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30">
              <div>
                <ToyBrick className="mr-2 h-5 w-5" />
                Play Together
              </div>
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
