import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState, useEffect } from "react";
import Onboarding from "@/pages/Onboarding";
import Dashboard from "@/pages/Dashboard";
import AllTickets from "@/pages/AllTickets";
import LearningModules from "@/pages/LearningModules";
import NotFound from "@/pages/not-found";

function Router() {
  const [, setLocation] = useLocation();
  const [isOnboardingComplete, setIsOnboardingComplete] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if onboarding is complete
    const onboardingComplete = localStorage.getItem(
      "focusflow-onboarding-complete",
    );
    setIsOnboardingComplete(!!onboardingComplete);
    setIsLoading(false);

    // Redirect to dashboard if onboarding is complete
    if (
      onboardingComplete &&
      (window.location.pathname === "/" ||
        window.location.pathname === "/onboarding")
    ) {
      setLocation("/dashboard");
    }
  }, [setLocation]);

  const handleOnboardingComplete = () => {
    setIsOnboardingComplete(true);
    setLocation("/dashboard");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isOnboardingComplete) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/tickets" component={AllTickets} />
      <Route path="/learning-modules" component={LearningModules} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
