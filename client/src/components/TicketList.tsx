import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import {
  Bug,
  AlertCircle,
  CheckCircle2,
  Clock,
  User,
  ArrowRight,
} from "lucide-react";
import { JIRATicket } from "./FocusCard";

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

export interface TicketListItem {
  key: string;
  title: string;
  priority: "low" | "medium" | "high" | "highest";
  type: "story" | "task" | "bug" | "epic";
  parent?: string;
  assignee: string;
  assignedBy: string;
  status: "todo" | "in-progress" | "done";
  estimate?: string;
  score: number;
  scoreFactors: ScoreFactors;
  isFocused?: boolean;
}

interface TicketListProps {
  tickets: TicketListItem[];
  currentFocusTicket?: string;
  onSelectTicket: (ticket: TicketListItem) => void;
}

export default function TicketList({
  tickets,
  currentFocusTicket,
  onSelectTicket,
}: TicketListProps) {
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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "todo":
        return <Badge variant="secondary">To Do</Badge>;
      case "in-progress":
        return (
          <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
            In Progress
          </Badge>
        );
      case "done":
        return (
          <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
            Done
          </Badge>
        );
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">All Tickets</h2>
        <Badge variant="outline">{tickets.length} tickets</Badge>
      </div>

      <div className="space-y-3">
        {tickets.map((ticket, index) => {
          const isCurrentFocus = ticket.key === currentFocusTicket;

          return (
            <motion.div
              key={ticket.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}>
              <Card
                className={`hover-elevate cursor-pointer transition-all duration-200 ${
                  isCurrentFocus
                    ? "ring-2 ring-primary border-primary bg-primary/5"
                    : "hover:border-muted-foreground/20"
                }`}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        {getTypeIcon(ticket.type)}
                        <span
                          className={`font-mono text-sm font-medium underline decoration-2 underline-offset-2 ${
                            ticket.type === "bug"
                              ? "text-red-500 decoration-red-500"
                              : "text-primary decoration-primary"
                          }`}>
                          {ticket.key}
                        </span>
                        <span
                          className={`w-2 h-2 rounded-full ${getPriorityColor(
                            ticket.priority
                          )}`}
                        />
                        {ticket.parent && (
                          <Badge variant="outline" className="text-xs">
                            {ticket.parent}
                          </Badge>
                        )}
                      </div>

                      <h3 className="font-medium text-foreground">
                        {ticket.title}
                      </h3>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {ticket.assignee}
                        </div>
                        {ticket.estimate && (
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {ticket.estimate}
                          </div>
                        )}
                        <div>{getStatusBadge(ticket.status)}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Score display */}
                      <div className="text-right">
                        <div
                          className={`text-sm font-bold ${
                            ticket.score >= 8.5
                              ? "text-green-600 dark:text-green-400"
                              : ticket.score >= 7.0
                              ? "text-yellow-600 dark:text-yellow-400"
                              : "text-red-600 dark:text-red-400"
                          }`}>
                          {ticket.score.toFixed(1)}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          score
                        </div>
                      </div>

                      {isCurrentFocus && (
                        <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                          Current Focus
                        </Badge>
                      )}
                      <Button
                        size="sm"
                        variant={isCurrentFocus ? "default" : "outline"}
                        onClick={() => onSelectTicket(ticket)}
                        disabled={isCurrentFocus}
                        data-testid={`button-select-${ticket.key}`}>
                        {isCurrentFocus ? "Focused" : "Focus"}
                        {!isCurrentFocus && (
                          <ArrowRight className="w-3 h-3 ml-1" />
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
