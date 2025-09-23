import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Sparkles, Trophy, ArrowRight, CheckCircle2 } from "lucide-react";
import Confetti from 'react-confetti';
import { useEffect, useState } from "react";

interface CelebrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNextTask: () => void;
  completedTicket: string;
  newStreak: number;
}

export default function CelebrationModal({ 
  isOpen, 
  onClose, 
  onNextTask, 
  completedTicket, 
  newStreak 
}: CelebrationModalProps) {
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (isOpen) {
      setShowConfetti(true);
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
      const timer = setTimeout(() => setShowConfetti(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const getStreakBadgeText = () => {
    if (newStreak === 1) return "First day complete!";
    if (newStreak < 5) return "Building momentum";
    if (newStreak < 10) return "On fire!";
    if (newStreak < 20) return "Unstoppable!";
    return "Legendary!";
  };

  return (
    <>
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={200}
          gravity={0.3}
        />
      )}
      
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          <DialogHeader className="text-center space-y-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
              className="mx-auto w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center"
            >
              <Trophy className="w-10 h-10 text-green-600 dark:text-green-400" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <DialogTitle className="text-2xl mb-2">🎉 Fantastic Work!</DialogTitle>
              <DialogDescription className="text-base">
                You've successfully completed all tasks for{' '}
                <span className="font-mono text-primary font-medium">{completedTicket}</span>
              </DialogDescription>
            </motion.div>
          </DialogHeader>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-center gap-4">
              <Badge variant="secondary" className="px-3 py-1">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Task Complete
              </Badge>
              <Badge className="px-3 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white">
                <Trophy className="w-4 h-4 mr-2" />
                {newStreak} Day Streak - {getStreakBadgeText()}
              </Badge>
            </div>

            <div className="bg-muted/30 rounded-lg p-4 text-center space-y-2">
              <Sparkles className="w-6 h-6 mx-auto text-primary" />
              <div className="text-sm">
                <div className="font-medium">You're building amazing habits!</div>
                <div className="text-muted-foreground">Consistent daily focus leads to exceptional results.</div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                onClick={onClose}
                className="flex-1"
                data-testid="button-close-celebration"
              >
                Take a Break
              </Button>
              <Button 
                onClick={onNextTask}
                className="flex-1"
                data-testid="button-next-task"
              >
                Next Task
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        </DialogContent>
      </Dialog>
    </>
  );
}