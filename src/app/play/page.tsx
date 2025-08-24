import PatternGame from '@/components/PatternGame';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function PlayPage() {
  return (
      <Card>
        <CardHeader>
          <CardTitle>Improve the Pet!</CardTitle>
          <CardDescription>Solve the puzzle to boost the CivicPet's stats. Play with a friend for a bigger reward!</CardDescription>
        </CardHeader>
        <CardContent>
          <PatternGame />
        </CardContent>
      </Card>
  );
}
