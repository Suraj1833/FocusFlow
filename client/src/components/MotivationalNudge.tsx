import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Sparkles } from "lucide-react";
import { useEffect } from "react";

interface MotivationalNudgeProps {
  isVisible: boolean;
  message: string;
  onHide: () => void;
}

export default function MotivationalNudge({ isVisible, message, onHide }: MotivationalNudgeProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onHide();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onHide]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <div className="bg-green-500 text-white p-4 rounded-lg shadow-lg max-w-sm flex items-start gap-3">
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
            </motion.div>
            <div className="flex-1">
              <div className="font-medium text-sm mb-1">Task Completed!</div>
              <div className="text-xs opacity-90">{message}</div>
            </div>
            <motion.div
              animate={{ 
                rotate: [0, 15, -15, 0],
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                duration: 1,
                repeat: 2,
                ease: "easeInOut"
              }}
            >
              <Sparkles className="w-4 h-4 text-yellow-200" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}