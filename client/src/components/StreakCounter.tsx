import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Flame, Trophy, Target } from "lucide-react";
import { useEffect, useState } from "react";

interface StreakCounterProps {
  streak: number;
  onStreakUpdate?: (newStreak: number) => void;
}

export default function StreakCounter({ streak, onStreakUpdate }: StreakCounterProps) {
  const [displayStreak, setDisplayStreak] = useState(streak);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (streak !== displayStreak) {
      setIsAnimating(true);
      const timer = setTimeout(() => {
        setDisplayStreak(streak);
        setIsAnimating(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [streak, displayStreak]);

  const getStreakMessage = () => {
    if (streak === 0) return "Start your streak today!";
    if (streak === 1) return "Great start! Keep it up!";
    if (streak < 5) return "Building momentum...";
    if (streak < 10) return "You're on fire!";
    if (streak < 20) return "Unstoppable!";
    return "Legendary streak!";
  };

  const getStreakIcon = () => {
    if (streak === 0) return Target;
    if (streak < 5) return Flame;
    return Trophy;
  };

  const Icon = getStreakIcon();

  return (
    <Card className="hover-elevate">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <motion.div
            animate={isAnimating ? { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] } : {}}
            transition={{ duration: 0.5 }}
            className={`p-2 rounded-lg ${
              streak === 0 ? 'bg-muted' : 
              streak < 5 ? 'bg-orange-100 dark:bg-orange-900/20' :
              streak < 10 ? 'bg-red-100 dark:bg-red-900/20' :
              'bg-yellow-100 dark:bg-yellow-900/20'
            }`}
          >
            <Icon className={`w-5 h-5 ${
              streak === 0 ? 'text-muted-foreground' :
              streak < 5 ? 'text-orange-500' :
              streak < 10 ? 'text-red-500' :
              'text-yellow-500'
            }`} />
          </motion.div>
          
          <div className="flex-1">
            <div className="flex items-baseline gap-2">
              <motion.span 
                key={displayStreak}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-2xl font-bold"
                data-testid="streak-count"
              >
                {displayStreak}
              </motion.span>
              <span className="text-sm text-muted-foreground">day streak</span>
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {getStreakMessage()}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}