import { MetricCard } from "../MetricCard";
import { Users } from "lucide-react";

export default function MetricCardExample() {
  return (
    <div className="p-4">
      <MetricCard
        title="Active Users"
        value="2,345"
        change={12.5}
        icon={Users}
        description="Total active trainees"
      />
    </div>
  );
}
