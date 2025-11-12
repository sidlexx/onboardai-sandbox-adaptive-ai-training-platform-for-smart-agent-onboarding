import { ChartCard } from "../ChartCard";

export default function ChartCardExample() {
  return (
    <div className="p-4">
      <ChartCard title="Training Progress">
        <div className="flex h-64 items-center justify-center text-muted-foreground">
          Chart visualization area
        </div>
      </ChartCard>
    </div>
  );
}
