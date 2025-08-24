import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Newspaper, Wrench, Heart } from 'lucide-react';

const activities = [
  {
    icon: Newspaper,
    title: "New Message Displayed",
    description: "'Welcome to our city!' from a friendly visitor.",
    time: "2m ago",
  },
  {
    icon: Wrench,
    title: "Routine Maintenance",
    description: "Team B performed a system check-up.",
    time: "1h ago",
  },
  {
    icon: Heart,
    title: "Happiness Boost!",
    description: "CivicPet's happiness increased from community interaction.",
    time: "3h ago",
  },
  {
    icon: Wrench,
    title: "Software Update v1.2",
    description: "New puzzle logic and performance improvements.",
    time: "1d ago",
  },
];

export default function ActivityFeedCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity Feed</CardTitle>
        <CardDescription>Latest updates and interactions.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-start gap-4">
              <Avatar className="h-10 w-10 border">
                <AvatarFallback className="bg-secondary">
                  <activity.icon className="h-5 w-5 text-muted-foreground" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-medium">{activity.title}</p>
                <p className="text-sm text-muted-foreground">{activity.description}</p>
              </div>
              <p className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
