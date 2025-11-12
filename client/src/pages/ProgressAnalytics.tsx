import { ChartCard } from "@/components/ChartCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimatedButton } from "@/components/AnimatedButton";
import { Download, TrendingUp, Users, Clock } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

export default function ProgressAnalytics() {
  const { toast } = useToast();
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Progress Analytics</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Detailed insights into training performance and trends
          </p>
        </div>
        <AnimatedButton 
          variant="outline" 
          data-testid="button-export"
          onClick={() => toast({
            title: "Exporting Report",
            description: "Your analytics report is being generated...",
            className: "bg-blue-500/10 border-blue-500/20 text-blue-700 dark:text-blue-400",
          })}
        >
          <Download className="h-4 w-4 mr-2" />
          Export Report
        </AnimatedButton>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Retention Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">94.2%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Agents completing full training
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Completion Speed</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">18.5 days</div>
            <p className="text-xs text-muted-foreground mt-1">
              From start to certification
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Trainees</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground mt-1">
              Active in last 30 days
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title="Performance Trends">
          <div className="space-y-6">
            <div className="h-48 flex items-center justify-center border border-dashed rounded-md">
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-chart-1">📈</div>
                <div className="text-sm text-muted-foreground">Line chart showing performance over time</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-chart-1">87%</div>
                <div className="text-xs text-muted-foreground">Avg Score</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-chart-2">142</div>
                <div className="text-xs text-muted-foreground">Active Agents</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-chart-3">95%</div>
                <div className="text-xs text-muted-foreground">Success Rate</div>
              </div>
            </div>
          </div>
        </ChartCard>

        <ChartCard title="Module Completion Rates">
          <div className="space-y-4">
            {[
              { name: "Customer Service Basics", completion: 98 },
              { name: "Advanced Communication", completion: 87 },
              { name: "Problem Solving", completion: 76 },
              { name: "Product Knowledge", completion: 82 },
              { name: "Team Collaboration", completion: 91 },
            ].map((module, i) => (
              <div key={i} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{module.name}</span>
                  <span className="text-muted-foreground">{module.completion}%</span>
                </div>
                <Progress value={module.completion} className="h-2" />
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Detailed Performance Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left text-sm">
                  <th className="pb-3 font-semibold">Module</th>
                  <th className="pb-3 font-semibold">Enrolled</th>
                  <th className="pb-3 font-semibold">Completed</th>
                  <th className="pb-3 font-semibold">Avg Score</th>
                  <th className="pb-3 font-semibold">Avg Time</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  { module: "Customer Service Basics", enrolled: 245, completed: 240, score: 92, time: "2.5h" },
                  { module: "Advanced Communication", enrolled: 198, completed: 172, score: 87, time: "3.2h" },
                  { module: "Problem Solving", enrolled: 167, completed: 127, score: 84, time: "4.1h" },
                  { module: "Product Knowledge", enrolled: 156, completed: 128, score: 89, time: "3.8h" },
                  { module: "Team Collaboration", enrolled: 134, completed: 122, score: 91, time: "2.9h" },
                ].map((row, i) => (
                  <tr key={i} className="border-b last:border-0">
                    <td className="py-3">{row.module}</td>
                    <td className="py-3">{row.enrolled}</td>
                    <td className="py-3">{row.completed}</td>
                    <td className="py-3">{row.score}%</td>
                    <td className="py-3">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
