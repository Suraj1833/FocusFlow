import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Bug, AlertCircle, CheckCircle2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import MotivationalNudge from "./MotivationalNudge";

export interface MicroTask {
  id: string;
  title: string;
  description: string;
  timeEstimate: string;
  completed: boolean;
}

export interface ScoreFactors {
  priorityWeight: number;
  dueDateUrgency: number;
  effortScore: number;
  parentContext: number;
  statusWeight: number;
  freshnessScore: number;
  commentActivity: number;
  explanation: string;
}

export interface JIRATicket {
  key: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high" | "highest";
  type: "story" | "task" | "bug" | "epic";
  dueDate?: string;
  estimate?: string;
  microTasks: MicroTask[];
  whySelected: string;
  score: number;
  scoreFactors: ScoreFactors;
}

interface FocusCardProps {
  ticket: JIRATicket;
  onTaskComplete: (taskId: string) => void;
  onAllTasksComplete: () => void;
}

/**
 * Small popover that explains the score in plain English.
 * It positions itself based on the anchorRef.
 */
export function ScorePopover({
  anchorRef,
  onClose,
  ticket,
}: {
  anchorRef: React.RefObject<HTMLElement>;
  onClose: () => void;
  ticket: JIRATicket;
}) {
  const [style, setStyle] = useState<React.CSSProperties>({});
  useEffect(() => {
    const anchor = anchorRef.current;
    if (!anchor) return;
    const rect = anchor.getBoundingClientRect();

    setStyle({
      position: "absolute",
      top: rect.bottom + 8, // place just below the anchor
      left: rect.left, // align left edge
      zIndex: 9999,
      width: 320,
    });
  }, [anchorRef]);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      const target = e.target as HTMLElement;
      const pop = target.closest?.(".focusflow-score-popover");
      const anchor = target.closest?.(".focusflow-score-anchor");
      if (!pop && !anchor) onClose();
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [anchorRef, onClose]);

  const prettyPriority = ticket.priority
    ? ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)
    : "Unknown";

  const getScoreColor = (score: number) => {
    if (score >= 8.5) return "text-green-600 dark:text-green-400";
    if (score >= 7.0) return "text-yellow-600 dark:text-yellow-400";
    return "text-red-600 dark:text-red-400";
  };

  const formatFactorScore = (score: number) => {
    return (score * 10).toFixed(1);
  };

  return (
    <div className="focusflow-score-popover" style={style}>
      <div className="bg-background dark:bg-card shadow-lg rounded-md border p-4 text-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="font-semibold">AI Score</div>
          <div className={`text-lg font-bold ${getScoreColor(ticket.score)}`}>
            {ticket.score.toFixed(1)}/10
          </div>
        </div>

        <div className="space-y-2 mb-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Priority</span>
            <span className="font-medium">High</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Due Date:</span>
            <span className="font-medium">Sep 26, 2025 (Due in 2 days)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Assignee</span>
            <span className="font-medium">John Doe</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Assigned By:</span>
            <span className="font-medium">Alex Chan</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Story Points:</span>
            <span className="font-medium">5</span>
          </div>
        </div>

        <div className="border-t pt-3">
          <div className="text-xs text-muted-foreground mb-2">
            Why this scored highest:
          </div>
          <div className="text-xs leading-relaxed">
            {ticket.scoreFactors.explanation} "Dummy score" these data will be
            pulled out from JIRA
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FocusCard({
  ticket,
  onTaskComplete,
  onAllTasksComplete,
}: FocusCardProps) {
  const [showNudge, setShowNudge] = useState(false);
  const [lastCompletedTask, setLastCompletedTask] = useState<string>("");
  const [showScorePopover, setShowScorePopover] = useState(false);
  const scoreAnchorRef = useRef<HTMLDivElement | null>(null);

  const completedTasks = ticket.microTasks.filter(
    (task) => task.completed
  ).length;
  const totalTasks = ticket.microTasks.length;
  const progressPercentage =
    totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;

  const handleTaskToggle = (taskId: string) => {
    const task = ticket.microTasks.find((t) => t.id === taskId);
    if (task && !task.completed) {
      setLastCompletedTask(task.title);
      setShowNudge(true);
      onTaskComplete(taskId);

      // Check if this completion makes all tasks complete
      const remainingTasks = ticket.microTasks.filter(
        (t) => t.id !== taskId && !t.completed
      );
      if (remainingTasks.length === 0) {
        setTimeout(() => {
          onAllTasksComplete();
        }, 1000);
      }
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "highest":
        return "bg-red-500";
      case "high":
        return "bg-orange-500";
      case "medium":
        return "bg-yellow-500";
      case "low":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "bug":
        return <Bug className="w-4 h-4 text-red-500" />;
      case "story":
        return <AlertCircle className="w-4 h-4 text-blue-500" />;
      default:
        return <CheckCircle2 className="w-4 h-4 text-green-500" />;
    }
  };

  // Use the direct score field
  const numericScore = `${ticket.score.toFixed(1)}/10`;

  // Use whySelected as is since it no longer contains the score
  const whyTextOnly = ticket.whySelected;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}>
        <Card className="w-full max-w-2xl hover-elevate">
          <CardHeader>
            <div className="space-y-3">
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-2 min-w-0">
                  {getTypeIcon(ticket.type)}
                  <span className="font-mono text-sm text-primary underline decoration-primary decoration-2 underline-offset-2 font-medium">
                    {ticket.key}
                  </span>
                </div>

                <div className="ml-4 shrink-0 relative">
                  <div
                    ref={scoreAnchorRef}
                    className="focusflow-score-anchor inline-flex items-center gap-2 rounded-full px-3 py-1 border bg-muted/30 hover:bg-muted cursor-pointer select-none"
                    onClick={() => setShowScorePopover((prev) => !prev)}
                    role="button"
                    aria-haspopup="dialog"
                    aria-expanded={showScorePopover}>
                    <span
                      className={`w-2 h-2 rounded-full ${getPriorityColor(
                        ticket.priority
                      )}`}
                    />
                    <span className="text-sm truncate max-w-[12rem]">
                      {whyTextOnly}
                    </span>
                    <span className="ml-2 px-2 py-0.5 bg-white/90 rounded-full text-xs font-medium border">
                      {numericScore ?? "Score"}
                    </span>
                  </div>

                  {showScorePopover && (
                    <ScorePopover
                      anchorRef={scoreAnchorRef}
                      onClose={() => setShowScorePopover(false)}
                      ticket={ticket}
                    />
                  )}
                </div>
              </div>

              <div className="w-full">
                <CardTitle className="text-xl break-words whitespace-normal">
                  {ticket.title}
                </CardTitle>
                <CardDescription className="text-base break-words whitespace-normal">
                  {ticket.description}
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Microtasks */}
            <div className="space-y-3">
              <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
                Microtasks
              </h4>
              <AnimatePresence>
                {ticket.microTasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    className={`flex items-start gap-3 p-3 rounded-lg border transition-all duration-200 ${
                      task.completed
                        ? "bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800"
                        : "bg-card hover:bg-muted/50"
                    }`}>
                    <Checkbox
                      checked={task.completed}
                      onCheckedChange={() => handleTaskToggle(task.id)}
                      className="mt-1"
                      data-testid={`checkbox-task-${task.id}`}
                    />
                    <div className="flex-1 space-y-1">
                      <div
                        className={`font-medium ${
                          task.completed
                            ? "line-through text-muted-foreground"
                            : ""
                        }`}>
                        {task.title}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {task.description}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {task.timeEstimate}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <MotivationalNudge
        isVisible={showNudge}
        message={`Great job completing "${lastCompletedTask}"! Keep the momentum going!`}
        onHide={() => setShowNudge(false)}
      />
    </>
  );
}
