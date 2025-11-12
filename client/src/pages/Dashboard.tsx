import { MetricCard } from "@/components/MetricCard";
import { ChartCard } from "@/components/ChartCard";
import { Users, BookOpen, Trophy, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useState, useEffect } from "react";

export default function Dashboard() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  return (
    <div className="space-y-6">
      <div className={`transition-all duration-700 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5"}`}>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Welcome back! Here's your training overview.
        </p>
      </div>

      <div className={`grid gap-4 md:grid-cols-2 lg:grid-cols-4 transition-all duration-700 delay-100 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>
        <MetricCard
          title="Modules Completed"
          value="24"
          change={15.3}
          icon={BookOpen}
        />
        <MetricCard
          title="Time to Productivity"
          value="12.5 days"
          change={-8.2}
          icon={Clock}
        />
        <MetricCard
          title="Average Score"
          value="87%"
          change={5.1}
          icon={Trophy}
        />
        <MetricCard
          title="Active Agents"
          value="142"
          change={12.4}
          icon={Users}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title="Learning Progress">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Customer Service Basics</span>
              <span className="text-muted-foreground">100%</span>
            </div>
            <Progress value={100} className="h-2" />
            
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Advanced Communication</span>
              <span className="text-muted-foreground">75%</span>
            </div>
            <Progress value={75} className="h-2" />
            
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Problem Solving</span>
              <span className="text-muted-foreground">45%</span>
            </div>
            <Progress value={45} className="h-2" />
            
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Product Knowledge</span>
              <span className="text-muted-foreground">20%</span>
            </div>
            <Progress value={20} className="h-2" />
          </div>
        </ChartCard>

        <ChartCard title="Performance Trends">
          <div className="h-64 flex items-center justify-center border border-dashed rounded-md">
            <div className="text-center">
              <div className="text-6xl font-bold text-primary">87%</div>
              <div className="mt-2 text-sm text-muted-foreground">Average Score</div>
              <div className="mt-4 flex items-center justify-center gap-4 text-xs">
                <div className="flex items-center gap-1">
                  <div className="h-3 w-3 rounded-full bg-chart-1" />
                  <span>This Week: 89%</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="h-3 w-3 rounded-full bg-chart-2" />
                  <span>Last Week: 85%</span>
                </div>
              </div>
            </div>
          </div>
        </ChartCard>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { module: "Customer Escalation Scenarios", time: "2 hours ago", score: 92 },
              { module: "Email Communication Best Practices", time: "5 hours ago", score: 88 },
              { module: "Product Troubleshooting Guide", time: "1 day ago", score: 85 },
              { module: "Team Collaboration Workshop", time: "2 days ago", score: 90 },
            ].map((activity, i) => (
              <div key={i} className="flex items-center justify-between border-b pb-4 last:border-0">
                <div>
                  <div className="font-medium">{activity.module}</div>
                  <div className="text-xs text-muted-foreground">{activity.time}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold">{activity.score}%</span>
                  <div className="h-2 w-20 rounded-full bg-secondary">
                    <div
                      className="h-2 rounded-full bg-primary"
                      style={{ width: `${activity.score}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
