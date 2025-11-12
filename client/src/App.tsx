import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AppSidebar } from "@/components/AppSidebar";
import { TopNavBar } from "@/components/TopNavBar";
import LandingPage from "@/pages/LandingPage";
import Dashboard from "@/pages/Dashboard";
import TrainingSandbox from "@/pages/TrainingSandbox";
import ScenarioBuilder from "@/pages/ScenarioBuilder";
import ProgressAnalytics from "@/pages/ProgressAnalytics";
import ResourceLibrary from "@/pages/ResourceLibrary";
import ChatFeedback from "@/pages/ChatFeedback";
import AdminConsole from "@/pages/AdminConsole";
import Settings from "@/pages/Settings";
import Achievements from "@/pages/Achievements";
import NotFound from "@/pages/not-found";
import { useLocation } from "wouter";

function Router() {
  const [location] = useLocation();
  
  // Show landing page only on root, all other routes show the dashboard layout
  if (location === "/welcome" || location === "/") {
    return <LandingPage />;
  }

  return (
    <Switch>
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/sandbox" component={TrainingSandbox} />
      <Route path="/builder" component={ScenarioBuilder} />
      <Route path="/analytics" component={ProgressAnalytics} />
      <Route path="/library" component={ResourceLibrary} />
      <Route path="/chat" component={ChatFeedback} />
      <Route path="/admin" component={AdminConsole} />
      <Route path="/settings" component={Settings} />
      <Route path="/achievements" component={Achievements} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <AppContent style={style} />
          <Toaster />
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

function AppContent({ style }: { style: any }) {
  const [location] = useLocation();
  const isLandingPage = location === "/" || location === "/welcome";

  if (isLandingPage) {
    return <Router />;
  }

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1">
          <TopNavBar />
          <main className="flex-1 overflow-auto p-6">
            <Router />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
