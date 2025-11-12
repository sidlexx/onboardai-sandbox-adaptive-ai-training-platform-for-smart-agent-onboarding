import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  showTimeSelector?: boolean;
}

export function ChartCard({ title, children, showTimeSelector = true }: ChartCardProps) {
  const [timeRange, setTimeRange] = useState("7d");

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
        {showTimeSelector && (
          <Tabs value={timeRange} onValueChange={setTimeRange}>
            <TabsList>
              <TabsTrigger value="7d" data-testid="tab-7d">7D</TabsTrigger>
              <TabsTrigger value="30d" data-testid="tab-30d">30D</TabsTrigger>
              <TabsTrigger value="90d" data-testid="tab-90d">90D</TabsTrigger>
              <TabsTrigger value="all" data-testid="tab-all">All</TabsTrigger>
            </TabsList>
          </Tabs>
        )}
      </CardHeader>
      <CardContent className="min-h-80">
        {children}
      </CardContent>
    </Card>
  );
}
