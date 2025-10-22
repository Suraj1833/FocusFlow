import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import FocusCard, { JIRATicket, MicroTask } from "@/components/FocusCard";
import type { ScoreFactors } from "@shared/schema";
import StreakCounter from "@/components/StreakCounter";
import CelebrationModal from "@/components/CelebrationModal";
import Navigation from "@/components/Navigation";

export default function Dashboard() {
  // Get current focused ticket from localStorage or default
  const [currentTicket, setCurrentTicket] = useState<JIRATicket>(() => {
    const stored = localStorage.getItem("focusflow-current-ticket");
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        // Fall through to default
      }
    }

    return {
      key: "DEV-123",
      title: "Implement user authentication system",
      description:
        "Create a secure login and registration system with JWT tokens and password hashing for the web application.",
      priority: "high",
      type: "story",
      assignee: "John Doe",
      assignedBy: "John Smith",
      dueDate: "Today",
      estimate: "8h",
      whySelected: "High priority • Due in 2 days • Est. 2h",
      score: 8.7,
      scoreFactors: {
        priorityWeight: 0.85, // High priority
        dueDateUrgency: 1.0, // Due today
        effortScore: 0.75, // Reasonable effort for impact
        parentContext: 0.9, // Part of critical user management epic
        statusWeight: 0.8, // In progress, momentum exists
        freshnessScore: 0.7, // Updated recently
        commentActivity: 0.6, // Some discussion happening
        explanation:
          "This task scores highest due to high priority, due date in next 2 days, and its critical role in the user management system. The effort-to-impact ratio is excellent, and recent activity shows momentum.",
      },
      microTasks: [
        {
          id: "1",
          title: "Set up authentication middleware",
          description: "Configure JWT middleware for route protection",
          timeEstimate: "45 min",
          completed: false,
        },
        {
          id: "2",
          title: "Create login API endpoint",
          description: "Build POST /api/login with email/password validation",
          timeEstimate: "35 min",
          completed: false,
        },
        {
          id: "3",
          title: "Implement password hashing",
          description: "Use bcrypt for secure password storage and comparison",
          timeEstimate: "30 min",
          completed: false,
        },
        {
          id: "4",
          title: "Build registration form",
          description: "Create React form with validation and error handling",
          timeEstimate: "55 min",
          completed: false,
        },
        {
          id: "5",
          title: "Add login form UI",
          description: "Design and implement user-friendly login interface",
          timeEstimate: "40 min",
          completed: false,
        },
        {
          id: "6",
          title: "Write authentication tests",
          description: "Create comprehensive test suite for auth flow",
          timeEstimate: "50 min",
          completed: false,
        },
      ],
    };
  });

  const [streak, setStreak] = useState(() => {
    return parseInt(localStorage.getItem("focusflow-streak") || "0");
  });

  const [showCelebration, setShowCelebration] = useState(false);

  // Save streak to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("focusflow-streak", streak.toString());
  }, [streak]);

  const handleTaskComplete = (taskId: string) => {
    const updatedTicket = {
      ...currentTicket,
      microTasks: currentTicket.microTasks.map((task) =>
        task.id === taskId ? { ...task, completed: true } : task
      ),
    };
    setCurrentTicket(updatedTicket);
    localStorage.setItem(
      "focusflow-current-ticket",
      JSON.stringify(updatedTicket)
    );
  };

  const handleAllTasksComplete = () => {
    // Increment streak
    const newStreak = streak + 1;
    setStreak(newStreak);

    // Show celebration modal
    setShowCelebration(true);
  };

  const handleNextTask = () => {
    // Get next highest scored task from the available tickets
    const nextTicket = {
      key: "DEV-124",
      title: "Fix login button not responding on mobile",
      description:
        "The login button does not respond to touch events on mobile devices running iOS Safari.",
      priority: "highest" as const,
      type: "bug" as const,
      dueDate: "30/09/2025",
      assignee: "John Doe",
      assignedBy: "John Smith",
      estimate: "2h",
      whySelected: "Priority High • Due in next 2 days • Assigned by Alex Chan",
      score: 8.9,
      scoreFactors: {
        priorityWeight: 1.0, // Highest priority
        dueDateUrgency: 1.0, // Due today
        effortScore: 0.9, // Quick fix with high impact
        parentContext: 0.8, // Related to auth system
        statusWeight: 0.7, // New ticket, needs attention
        freshnessScore: 0.9, // Just reported
        commentActivity: 0.8, // Users reporting issues
        explanation:
          "This critical bug affects mobile users and has the highest urgency. Despite being a smaller task, its impact on user experience makes it the top priority after completing the auth system.",
      },
      microTasks: [
        {
          id: "6",
          title: "Reproduce the bug on mobile",
          description:
            "Test login button on various mobile devices and browsers",
          timeEstimate: "20 min",
          completed: false,
        },
        {
          id: "7",
          title: "Check touch event handlers",
          description:
            "Inspect the button click handlers and touch event listeners",
          timeEstimate: "25 min",
          completed: false,
        },
        {
          id: "8",
          title: "Fix touch event handling",
          description:
            "Update button component to properly handle touch events",
          timeEstimate: "35 min",
          completed: false,
        },
        {
          id: "9",
          title: "Test on multiple devices",
          description:
            "Verify fix works across different mobile devices and browsers",
          timeEstimate: "30 min",
          completed: false,
        },
        {
          id: "10",
          title: "Update touch event documentation",
          description:
            "Document the fix and best practices for mobile touch events",
          timeEstimate: "15 min",
          completed: false,
        },
      ],
    };

    setCurrentTicket(nextTicket);
    localStorage.setItem(
      "focusflow-current-ticket",
      JSON.stringify(nextTicket)
    );
    setShowCelebration(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation streak={streak} />

      <main className="container mx-auto px-4 py-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-2">
          <h1 className="text-3xl font-bold">Today's Focus</h1>
          <p className="text-muted-foreground">
            Your AI-selected task is ready. Complete all microtasks to build
            your streak!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4">
          <div className="lg:col-span-3">
            <FocusCard
              ticket={currentTicket}
              onTaskComplete={handleTaskComplete}
              onAllTasksComplete={handleAllTasksComplete}
            />
          </div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="bg-card rounded-lg border p-4">
              <h3 className="font-semibold mb-3">Today's Progress</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tasks completed</span>
                  <span className="font-medium">
                    {currentTicket.microTasks.filter((t) => t.completed).length}
                    /{currentTicket.microTasks.length}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${
                        (currentTicket.microTasks.filter((t) => t.completed)
                          .length /
                          currentTicket.microTasks.length) *
                        100
                      }%`,
                    }}
                  />
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Time remaining</span>
                  <span className="font-medium">
                    {currentTicket.microTasks
                      .filter((t) => !t.completed)
                      .reduce((total, task) => {
                        const mins = parseInt(
                          task.timeEstimate.match(/\d+/)?.[0] || "0"
                        );
                        return total + mins;
                      }, 0)}{" "}
                    min
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}>
              <StreakCounter streak={streak} />
            </motion.div>
          </div>
        </div>
      </main>

      <CelebrationModal
        isOpen={showCelebration}
        onClose={() => setShowCelebration(false)}
        onNextTask={handleNextTask}
        completedTicket={currentTicket.key}
        newStreak={streak}
      />
    </div>
  );
}
