import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Newspaper, Wrench, Heart, Users, MessageSquare } from 'lucide-react';

const activities = [
    {
    icon: Users,
    title: "New Connection Formed!",
    description: "Two users just high-fived the pet together.",
    time: "30s ago",
  },
  {
    icon: MessageSquare,
    title: "New Message Displayed",
    description: "'What a fun way to meet people!' from a local.",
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
