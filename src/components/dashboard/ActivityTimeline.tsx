import { Card } from "@/components/ui/card";
import type { ActivityItem } from "@/lib/activity";

export function ActivityTimeline({ activity }: { activity: ActivityItem[] }) {
  return (
    <Card>
      <h3 className="mb-4 text-lg font-semibold text-[var(--nv-text)]">Recent Activity</h3>
      <ul className="space-y-4">
        {activity.map((item) => (
          <li key={item.id} className="flex gap-3">
            <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#4F8EF7]" />
            <div>
              <p className="text-sm text-[var(--nv-text-body)]">{item.text}</p>
              <p className="text-xs text-[var(--nv-text-subtle)]">{item.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
