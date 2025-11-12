import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gamepad2, LayoutDashboard, BarChart3, Library, Sparkles } from "lucide-react";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";

const greetingMessages = {
  morning: "Good morning! Ready to level up your skills?",
  afternoon: "Good afternoon! Let's continue your learning journey.",
  evening: "Good evening! Time to sharpen your expertise.",
  night: "Burning the midnight oil? Great dedication!",
};

function getTimeBasedGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return greetingMessages.morning;
  if (hour < 17) return greetingMessages.afternoon;
  if (hour < 21) return greetingMessages.evening;
  return greetingMessages.night;
}

export default function LandingPage() {
  const [, setLocation] = useLocation();
  const [greeting, setGreeting] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setGreeting(getTimeBasedGreeting());
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  const navigationCards = [
    {
      title: "Enter Training Sandbox",
      description: "Start your AI-powered interactive training",
      icon: Gamepad2,
      route: "/sandbox",
      gradient: "from-blue-500/20 to-cyan-500/20",
      iconColor: "text-blue-500",
      hoverGradient: "hover:from-blue-500/30 hover:to-cyan-500/30",
    },
    {
      title: "View Dashboard",
      description: "Track your progress and performance",
      icon: LayoutDashboard,
      route: "/dashboard",
      gradient: "from-green-500/20 to-emerald-500/20",
      iconColor: "text-green-500",
      hoverGradient: "hover:from-green-500/30 hover:to-emerald-500/30",
    },
    {
      title: "Explore Analytics",
      description: "Deep dive into your learning metrics",
      icon: BarChart3,
      route: "/analytics",
      gradient: "from-purple-500/20 to-pink-500/20",
      iconColor: "text-purple-500",
      hoverGradient: "hover:from-purple-500/30 hover:to-pink-500/30",
    },
    {
      title: "Resource Library",
      description: "Access AI-curated learning materials",
      icon: Library,
      route: "/library",
      gradient: "from-amber-500/20 to-orange-500/20",
      iconColor: "text-amber-500",
      hoverGradient: "hover:from-amber-500/30 hover:to-orange-500/30",
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-background to-green-500/5 animate-gradient" />
      
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 max-w-6xl">
        {/* Header Section */}
        <div
          className={`text-center mb-12 transition-all duration-1000 transform ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
          }`}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/60">
                <Gamepad2 className="h-10 w-10 text-primary-foreground animate-float" />
              </div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-blue-500 to-primary bg-clip-text text-transparent animate-gradient bg-300%">
            Welcome to OnboardAI
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-6">
            Sandbox for Accelerated Agent Training
          </p>
        </div>

        {/* AI Greeting Card */}
        <Card
          className={`mb-12 border-blue-500/20 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 transition-all duration-1000 delay-200 transform ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/20 animate-pulse-slow">
                <Sparkles className="h-6 w-6 text-blue-500" />
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-semibold mb-1 text-blue-600 dark:text-blue-400">
                  AI Assistant
                </h2>
                <p className="text-muted-foreground animate-fade-in">
                  {greeting}
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  You're logged in as <span className="font-semibold text-foreground">John Doe</span> (Agent)
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navigation Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 mb-12">
          {navigationCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Card
                key={card.route}
                className={`group cursor-pointer border-2 transition-all duration-500 hover:scale-105 hover:shadow-2xl bg-gradient-to-br ${card.gradient} ${card.hoverGradient} transform ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
                onClick={() => setLocation(card.route)}
                data-testid={`card-nav-${card.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <CardContent className="p-8">
                  <div className="flex flex-col items-center text-center gap-4">
                    <div className={`relative transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-xl group-hover:blur-2xl transition-all" />
                      <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-background/80 backdrop-blur border-2 border-primary/20 group-hover:border-primary/40 transition-all">
                        <Icon className={`h-10 w-10 ${card.iconColor} group-hover:animate-pulse-slow`} />
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {card.description}
                      </p>
                    </div>

                    <Button
                      className="mt-4 w-full group-hover:shadow-lg transition-all"
                      variant="outline"
                    >
                      Get Started
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Stats */}
        <div
          className={`grid gap-4 md:grid-cols-4 transition-all duration-1000 delay-700 transform ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {[
            { label: "Modules Completed", value: "24", color: "text-green-500" },
            { label: "Current Streak", value: "7 days", color: "text-blue-500" },
            { label: "Average Score", value: "87%", color: "text-purple-500" },
            { label: "Achievements", value: "3", color: "text-amber-500" },
          ].map((stat, i) => (
            <Card key={i} className="hover-elevate transition-all duration-300">
              <CardContent className="p-4 text-center">
                <div className={`text-3xl font-bold ${stat.color} mb-1`}>
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
