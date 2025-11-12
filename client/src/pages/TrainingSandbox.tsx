import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimatedButton } from "@/components/AnimatedButton";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Sparkles, RefreshCw, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

export default function TrainingSandbox() {
  const { toast } = useToast();
  const [tasks, setTasks] = useState([
    { id: 1, text: "Greet the customer warmly", completed: false },
    { id: 2, text: "Actively listen to their concern", completed: false },
    { id: 3, text: "Acknowledge the customer's frustration", completed: false },
    { id: 4, text: "Propose a solution", completed: false },
    { id: 5, text: "Confirm customer satisfaction", completed: false },
  ]);

  const toggleTask = (id: number) => {
    const task = tasks.find(t => t.id === id);
    const wasCompleted = task?.completed;
    
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));

    if (!wasCompleted) {
      toast({
        title: "Task Completed!",
        description: "Great progress on your training.",
        className: "bg-green-500/10 border-green-500/20 text-green-700 dark:text-green-400",
      });
    }
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progress = (completedCount / tasks.length) * 100;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Training Sandbox</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Interactive AI-powered training scenarios
          </p>
        </div>
        <AnimatedButton 
          data-testid="button-new-scenario"
          onClick={() => toast({
            title: "Generating New Scenario",
            description: "AI is creating a personalized training scenario for you...",
            className: "bg-blue-500/10 border-blue-500/20 text-blue-700 dark:text-blue-400",
          })}
        >
          <Sparkles className="h-4 w-4 mr-2" />
          Generate New Scenario
        </AnimatedButton>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="lg:col-span-1">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Current Scenario</CardTitle>
              <Badge variant="secondary">Difficulty: Medium</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-l-4 border-primary pl-4 py-2 italic bg-muted/30 rounded-r">
              <p className="text-sm font-medium mb-2">Scenario Context:</p>
              <p className="text-sm">
                A customer is calling about a delayed shipment. They ordered a product 5 days ago 
                with 2-day shipping, but it still hasn't arrived. The customer is frustrated and 
                considering canceling their order. The tracking shows the package is stuck at a 
                distribution center.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                AI-Generated Tasks
              </h3>
              <div className="space-y-3">
                {tasks.map((task) => (
                  <div key={task.id} className="flex items-start gap-3 p-3 rounded-md hover-elevate border">
                    <Checkbox
                      checked={task.completed}
                      onCheckedChange={() => toggleTask(task.id)}
                      data-testid={`checkbox-task-${task.id}`}
                    />
                    <span className={`text-sm flex-1 ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                      {task.text}
                    </span>
                    {task.completed && <CheckCircle2 className="h-4 w-4 text-chart-2" />}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="font-medium">Progress</span>
                <span className="text-muted-foreground">{completedCount}/{tasks.length} completed</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Interactive Response Area</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="h-64 rounded-md border border-dashed flex items-center justify-center text-muted-foreground">
              <div className="text-center space-y-2">
                <Sparkles className="h-8 w-8 mx-auto text-primary" />
                <p className="text-sm">AI Response Simulation Area</p>
                <p className="text-xs">Interactive elements will appear here</p>
              </div>
            </div>

            <div className="border-l-4 border-chart-2 pl-4 py-3 bg-muted/30 rounded-r">
              <div className="flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-chart-2 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">AI Feedback:</p>
                  <p className="text-sm mt-1 italic">
                    Great start! You've acknowledged the customer's concern. Remember to 
                    show empathy and provide a specific timeframe for resolution.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <AnimatedButton 
                variant="outline" 
                className="flex-1" 
                data-testid="button-hint"
                onClick={() => toast({
                  title: "Hint",
                  description: "Try expressing empathy first before offering solutions.",
                  className: "bg-blue-500/10 border-blue-500/20 text-blue-700 dark:text-blue-400",
                })}
              >
                Get Hint
              </AnimatedButton>
              <AnimatedButton 
                variant="outline" 
                className="flex-1" 
                data-testid="button-refresh"
                onClick={() => {
                  setTasks(tasks.map(t => ({ ...t, completed: false })));
                  toast({
                    title: "Scenario Reset",
                    description: "Ready to try again!",
                  });
                }}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Reset
              </AnimatedButton>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
