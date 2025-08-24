import StatusCard from '@/components/StatusCard';
import ArViewCard from '@/components/ArViewCard';
import ActivityFeedCard from '@/components/ActivityFeedCard';

export default function Home() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <ArViewCard />
          <ActivityFeedCard />
        </div>
        <div className="lg:col-span-1 space-y-6">
          <StatusCard />
        </div>
      </div>
    </div>
  );
}
