import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Target, Zap, TrendingUp } from "lucide-react";

interface WelcomeScreenProps {
  onContinue: () => void;
}

export default function WelcomeScreen({ onContinue }: WelcomeScreenProps) {
  const features = [
    {
      icon: Target,
      title: "One Focus Task",
      description: "No more decision paralysis. Get exactly one task to focus on each day."
    },
    {
      icon: Zap,
      title: "AI Breakdown",
      description: "Complex tasks broken into bite-sized, actionable microtasks."
    },
    {
      icon: TrendingUp,
      title: "Build Momentum",
      description: "Track your progress and build lasting productivity habits."
    }
  ];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl space-y-8"
      >
        <div className="text-center space-y-4">
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl font-bold text-foreground"
          >
            Welcome to <span className="text-primary">FocusFlow</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg text-muted-foreground max-w-lg mx-auto"
          >
            Kill procrastination and boost productivity with AI-powered task focus from your JIRA tickets.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="grid md:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="hover-elevate">
                <CardHeader className="text-center">
                  <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-sm">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center"
        >
          <Button 
            onClick={onContinue} 
            size="lg" 
            className="px-8"
            data-testid="button-get-started"
          >
            Get Started
          </Button>
          <p className="text-sm text-muted-foreground mt-4">
            Ready to transform your productivity? Let's set up your profile.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}