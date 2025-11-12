import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimatedButton } from "@/components/AnimatedButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Save } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export default function ScenarioBuilder() {
  const { toast } = useToast();
  const [scenarioTitle, setScenarioTitle] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [tasks, setTasks] = useState<string[]>([]);

  const addTask = () => {
    setTasks([...tasks, ""]);
  };

  const saveScenario = () => {
    if (!scenarioTitle) {
      toast({
        title: "Error",
        description: "Please enter a scenario title.",
        className: "bg-red-500/10 border-red-500/20 text-red-700 dark:text-red-400",
      });
      return;
    }
    
    toast({
      title: "Scenario Saved!",
      description: "Your training scenario has been created successfully.",
      className: "bg-green-500/10 border-green-500/20 text-green-700 dark:text-green-400",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Scenario Builder</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Create and customize training scenarios
          </p>
        </div>
        <Badge variant="secondary">Admin Only</Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Scenario Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Scenario Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Customer Complaint Resolution"
                  value={scenarioTitle}
                  onChange={(e) => setScenarioTitle(e.target.value)}
                  data-testid="input-scenario-title"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="difficulty">Difficulty Level</Label>
                <Select value={difficulty} onValueChange={setDifficulty}>
                  <SelectTrigger id="difficulty" data-testid="select-difficulty">
                    <SelectValue placeholder="Select difficulty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                    <SelectItem value="expert">Expert</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Scenario Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the scenario context and situation..."
                  rows={6}
                  data-testid="textarea-description"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger id="category" data-testid="select-category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="customer-service">Customer Service</SelectItem>
                    <SelectItem value="sales">Sales</SelectItem>
                    <SelectItem value="technical-support">Technical Support</SelectItem>
                    <SelectItem value="communication">Communication</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
              <CardTitle>Learning Tasks</CardTitle>
              <AnimatedButton size="sm" variant="outline" onClick={addTask} data-testid="button-add-task">
                <Plus className="h-4 w-4 mr-2" />
                Add Task
              </AnimatedButton>
            </CardHeader>
            <CardContent className="space-y-3">
              {tasks.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground text-sm">
                  No tasks added yet. Click "Add Task" to get started.
                </div>
              ) : (
                tasks.map((task, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder={`Task ${index + 1}`}
                      value={task}
                      onChange={(e) => {
                        const newTasks = [...tasks];
                        newTasks[index] = e.target.value;
                        setTasks(newTasks);
                      }}
                      data-testid={`input-task-${index}`}
                    />
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-1">
                  {scenarioTitle || "Untitled Scenario"}
                </h3>
                {difficulty && (
                  <Badge variant="secondary" className="text-xs">
                    {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                  </Badge>
                )}
              </div>

              <div className="border-l-4 border-primary pl-4 py-2 bg-muted/30 rounded-r">
                <p className="text-sm text-muted-foreground italic">
                  Scenario description will appear here...
                </p>
              </div>

              {tasks.length > 0 && (
                <div>
                  <h4 className="font-medium text-sm mb-2">Tasks:</h4>
                  <div className="space-y-2">
                    {tasks.map((task, index) => (
                      <div key={index} className="flex gap-2 text-sm">
                        <span className="text-muted-foreground">{index + 1}.</span>
                        <span>{task || `Task ${index + 1}`}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end gap-2">
        <AnimatedButton variant="outline" data-testid="button-cancel">Cancel</AnimatedButton>
        <AnimatedButton onClick={saveScenario} data-testid="button-save">
          <Save className="h-4 w-4 mr-2" />
          Save Scenario
        </AnimatedButton>
      </div>
    </div>
  );
}
