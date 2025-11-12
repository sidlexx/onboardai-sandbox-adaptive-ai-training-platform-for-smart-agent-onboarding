import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Star, Target, Zap, Award, Crown } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const achievements = [
  {
    id: 1,
    name: "First Steps",
    description: "Complete your first training module",
    icon: Star,
    unlocked: true,
    unlockedDate: "2 weeks ago",
  },
  {
    id: 2,
    name: "Quick Learner",
    description: "Complete 10 modules in a week",
    icon: Zap,
    unlocked: true,
    unlockedDate: "1 week ago",
  },
  {
    id: 3,
    name: "Perfect Score",
    description: "Score 100% on any module",
    icon: Target,
    unlocked: true,
    unlockedDate: "5 days ago",
  },
  {
    id: 4,
    name: "Consistent Performer",
    description: "Maintain 85%+ average for a month",
    icon: Trophy,
    unlocked: false,
    progress: 75,
  },
  {
    id: 5,
    name: "Master Communicator",
    description: "Complete all communication modules",
    icon: Award,
    unlocked: false,
    progress: 60,
  },
  {
    id: 6,
    name: "Training Champion",
    description: "Complete all available training modules",
    icon: Crown,
    unlocked: false,
    progress: 45,
  },
];

export default function Achievements() {
  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Achievements</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Track your progress and unlock badges
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Achievements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{achievements.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Unlocked</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-chart-2">{unlockedCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-chart-4">{achievements.length - unlockedCount}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {achievements.map((achievement) => {
          const Icon = achievement.icon;
          return (
            <Card
              key={achievement.id}
              className={achievement.unlocked ? "border-primary/50" : ""}
              data-testid={`card-achievement-${achievement.id}`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full ${
                      achievement.unlocked
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-base flex items-center gap-2">
                      {achievement.name}
                      {achievement.unlocked && (
                        <Badge className="bg-chart-2 text-white text-xs">
                          Unlocked
                        </Badge>
                      )}
                    </CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  {achievement.description}
                </p>
                {achievement.unlocked ? (
                  <p className="text-xs text-muted-foreground">
                    Unlocked {achievement.unlockedDate}
                  </p>
                ) : achievement.progress !== undefined ? (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{achievement.progress}%</span>
                    </div>
                    <Progress value={achievement.progress} className="h-2" />
                  </div>
                ) : null}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Leaderboard</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { rank: 1, name: "Sarah Chen", achievements: 18, avatar: "SC" },
              { rank: 2, name: "Michael Ross", achievements: 16, avatar: "MR" },
              { rank: 3, name: "You (John Doe)", achievements: unlockedCount, avatar: "JD", highlight: true },
              { rank: 4, name: "Emma Wilson", achievements: 12, avatar: "EW" },
              { rank: 5, name: "James Taylor", achievements: 11, avatar: "JT" },
            ].map((entry) => (
              <div
                key={entry.rank}
                className={`flex items-center gap-4 p-3 rounded-md ${
                  entry.highlight ? "bg-primary/10 border border-primary/20" : ""
                }`}
              >
                <div className="text-2xl font-bold text-muted-foreground w-8">
                  {entry.rank}
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-semibold">
                  {entry.avatar}
                </div>
                <div className="flex-1">
                  <div className="font-medium">{entry.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {entry.achievements} achievements unlocked
                  </div>
                </div>
                {entry.rank <= 3 && (
                  <Trophy
                    className={`h-5 w-5 ${
                      entry.rank === 1
                        ? "text-yellow-500"
                        : entry.rank === 2
                        ? "text-gray-400"
                        : "text-amber-600"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
