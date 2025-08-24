import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from '@/lib/utils';
import { Heart, Smile, Zap, Shield, Users } from "lucide-react";

const themedStats = [
  { name: "Health", value: 85, icon: Heart, colorClass: "[&>div]:bg-chart-1" },
  { name: "Happiness", value: 92, icon: Smile, colorClass: "[&>div]:bg-chart-4" },
  { name: "Energy", value: 78, icon: Zap, colorClass: "[&>div]:bg-chart-2" },
  { name: "Community", value: 60, icon: Users, colorClass: "[&>div]:bg-chart-5" },
  { name: "Integrity", value: 95, icon: Shield, colorClass: "[&>div]:bg-primary" },
];

export default function StatusCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pet Status</CardTitle>
        <CardDescription>Current condition of our CivicPet.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 pt-2">
        {themedStats.map((stat) => (
          <div key={stat.name} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <stat.icon className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium">{stat.name}</span>
              </div>
              <span className="font-semibold">{stat.value}%</span>
            </div>
            <Progress value={stat.value} className={cn("h-3", stat.colorClass)} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
