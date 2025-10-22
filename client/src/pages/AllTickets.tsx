import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import Navigation from "@/components/Navigation";
import TicketList, { TicketListItem } from "@/components/TicketList";
import ParkConfirmationModal from "@/components/ParkConfirmationModal";
import type { JIRATicket, ScoreFactors } from "@/components/FocusCard";

export default function AllTickets() {
  // Enhanced mock data with realistic scores and factors
  const [allTickets] = useState<TicketListItem[]>([
    {
      key: "DEV-123",
      title: "Implement user authentication system",
      priority: "high",
      type: "story",
      assignee: "John Doe",
      assignedBy: "John Smith",
      status: "in-progress",
      estimate: "8h",
      score: 8.9,
      scoreFactors: {
        priorityWeight: 0.85,
        dueDateUrgency: 1.0,
        effortScore: 0.75,
        parentContext: 0.9,
        statusWeight: 0.8,
        freshnessScore: 0.7,
        commentActivity: 0.6,
        explanation:
          "High priority task with immediate deadline and critical business impact.",
      },
      isFocused: false,
    },
    {
      key: "DEV-124",
      title: "Fix login button not responding on mobile",
      priority: "highest",
      type: "bug",
      assignee: "John Doe",
      assignedBy: "John Smith",
      status: "todo",
      estimate: "2h",
      score: 8.7,
      scoreFactors: {
        priorityWeight: 1.0,
        dueDateUrgency: 1.0,
        effortScore: 0.9,
        parentContext: 0.8,
        statusWeight: 0.7,
        freshnessScore: 0.9,
        commentActivity: 0.8,
        explanation:
          "Critical mobile bug affecting user experience with high user impact.",
      },
      isFocused: false,
    },
    {
      key: "DEV-125",
      title: "Add user profile page",
      priority: "medium",
      type: "story",
      parent: "EPIC-12",
      assignee: "John Doe",
      assignedBy: "John Smith",
      status: "todo",
      estimate: "5h",
      score: 6.2,
      scoreFactors: {
        priorityWeight: 0.6,
        dueDateUrgency: 0.4,
        effortScore: 0.7,
        parentContext: 0.8,
        statusWeight: 0.5,
        freshnessScore: 0.3,
        commentActivity: 0.2,
        explanation:
          "Medium priority feature with no immediate deadline. Part of larger user management epic.",
      },
      isFocused: false,
    },
    {
      key: "DEV-126",
      title: "Update API documentation",
      priority: "low",
      type: "task",
      assignee: "John Doe",
      assignedBy: "Alex Chen",
      status: "done",
      estimate: "3h",
      score: 4.1,
      scoreFactors: {
        priorityWeight: 0.3,
        dueDateUrgency: 0.2,
        effortScore: 0.6,
        parentContext: 0.4,
        statusWeight: 0.9, // Already done
        freshnessScore: 0.1,
        commentActivity: 0.1,
        explanation: "Low priority documentation task",
      },
      isFocused: false,
    },
    {
      key: "DEV-127",
      title: "Optimize database queries",
      priority: "medium",
      type: "task",
      assignee: "John Doe",
      assignedBy: "John Smith",
      status: "todo",
      estimate: "6h",
      score: 7.3,
      scoreFactors: {
        priorityWeight: 0.6,
        dueDateUrgency: 0.7,
        effortScore: 0.8,
        parentContext: 0.7,
        statusWeight: 0.6,
        freshnessScore: 0.8,
        commentActivity: 0.5,
        explanation:
          "Performance optimization with good impact-to-effort ratio and upcoming deadline.",
      },
      isFocused: false,
    },
    {
      key: "BUG-001",
      title: "Memory leak in React components",
      priority: "high",
      type: "bug",
      assignee: "John Doe",
      assignedBy: "Alex Chen",
      status: "in-progress",
      estimate: "4h",
      score: 8.1,
      scoreFactors: {
        priorityWeight: 0.85,
        dueDateUrgency: 0.8,
        effortScore: 0.75,
        parentContext: 0.6,
        statusWeight: 0.8,
        freshnessScore: 0.9,
        commentActivity: 0.7,
        explanation:
          "High priority performance bug with recent user reports and active development.",
      },
      isFocused: false,
    },
    {
      key: "FEAT-201",
      title: "Implement dark mode toggle",
      priority: "medium",
      type: "story",
      assignee: "John Doe",
      assignedBy: "Alex Chen",
      status: "todo",
      estimate: "3h",
      score: 5.8,
      scoreFactors: {
        priorityWeight: 0.6,
        dueDateUrgency: 0.3,
        effortScore: 0.8,
        parentContext: 0.5,
        statusWeight: 0.5,
        freshnessScore: 0.6,
        commentActivity: 0.4,
        explanation:
          "Nice-to-have feature with straightforward implementation but no urgency.",
      },
      isFocused: false,
    },
  ]);

  // Get current focused ticket from localStorage or default to highest scored ticket
  const [currentFocusTicket, setCurrentFocusTicket] = useState(() => {
    const stored = localStorage.getItem("focusflow-current-ticket");
    if (stored) {
      try {
        const ticket = JSON.parse(stored);
        return ticket.key;
      } catch {
        return "DEV-123"; // fallback
      }
    }
    return "DEV-123"; // default
  });
  const [showParkModal, setShowParkModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<TicketListItem | null>(
    null
  );
  const [, setLocation] = useLocation();

  // Sort tickets: focused first, then by score descending
  const sortedTickets = [...allTickets]
    .map((ticket) => ({
      ...ticket,
      isFocused: ticket.key === currentFocusTicket,
    }))
    .sort((a, b) => {
      if (a.isFocused) return -1;
      if (b.isFocused) return 1;
      return b.score - a.score;
    });

  const streak = parseInt(localStorage.getItem("focusflow-streak") || "0");

  const handleSelectTicket = (ticket: TicketListItem) => {
    if (ticket.key === currentFocusTicket) {
      return; // Already focused
    }

    // Check if current ticket has remaining tasks (simulate)
    const hasRemainingTasks = currentFocusTicket !== ticket.key;

    if (hasRemainingTasks) {
      setSelectedTicket(ticket);
      setShowParkModal(true);
    } else {
      // Direct switch if no remaining tasks
      console.log("Switching focus to:", ticket.key);
    }
  };

  const handleConfirmPark = () => {
    if (selectedTicket) {
      // Create the new focused ticket with microtasks
      const newFocusedTicket: JIRATicket = {
        key: selectedTicket.key,
        title: selectedTicket.title,
        description: getTicketDescription(selectedTicket.key),
        priority: selectedTicket.priority,
        type: selectedTicket.type,
        dueDate: getDueDate(selectedTicket.key),
        estimate: selectedTicket.estimate,
        score: selectedTicket.score,
        scoreFactors: selectedTicket.scoreFactors,
        whySelected:
          "Priority High • Due in next 2 days • Assigned by Alex Chan",
        microTasks: generateMicroTasks(
          selectedTicket.key,
          selectedTicket.title
        ),
      };

      // Update the focused ticket
      setCurrentFocusTicket(selectedTicket.key);
      localStorage.setItem(
        "focusflow-current-ticket",
        JSON.stringify(newFocusedTicket)
      );

      // Close modal
      setShowParkModal(false);
      setSelectedTicket(null);

      // Redirect to Dashboard
      setLocation("/dashboard");
    }
  };

  // Helper functions for ticket details
  const getTicketDescription = (key: string): string => {
    const descriptions: Record<string, string> = {
      "DEV-124":
        "The login button does not respond to touch events on mobile devices running iOS Safari.",
      "BUG-001":
        "Memory usage continues to grow over time, particularly in list components with frequent updates.",
      "DEV-127":
        "Database queries are taking too long, especially on the user dashboard and reports pages.",
      "FEAT-201":
        "Add a toggle button to switch between light and dark themes with system preference detection.",
      "DEV-125":
        "Create a comprehensive user profile page with editable fields, avatar upload, and preferences.",
    };
    return descriptions[key] || "Detailed description for this ticket.";
  };

  const getDueDate = (key: string): string | undefined => {
    const dueDates: Record<string, string> = {
      "DEV-124": "Today",
      "BUG-001": "Tomorrow",
      "DEV-127": "This week",
    };
    return dueDates[key];
  };

  const generateMicroTasks = (key: string, title: string) => {
    const microTaskSets: Record<string, any[]> = {
      "DEV-124": [
        {
          id: "1",
          title: "Reproduce bug on iOS Safari",
          description: "Test the issue on multiple iOS devices",
          timeEstimate: "20 min",
          completed: false,
        },
        {
          id: "2",
          title: "Debug touch event handlers",
          description: "Inspect event listeners and propagation",
          timeEstimate: "25 min",
          completed: false,
        },
        {
          id: "3",
          title: "Fix touch event handling",
          description: "Update button component for mobile compatibility",
          timeEstimate: "35 min",
          completed: false,
        },
        {
          id: "4",
          title: "Test across devices",
          description: "Verify fix on iOS, Android, and various browsers",
          timeEstimate: "30 min",
          completed: false,
        },
      ],
      "BUG-001": [
        {
          id: "1",
          title: "Profile memory usage patterns",
          description: "Use Chrome DevTools to identify leak sources",
          timeEstimate: "40 min",
          completed: false,
        },
        {
          id: "2",
          title: "Audit component lifecycle",
          description: "Check useEffect cleanup and event listeners",
          timeEstimate: "35 min",
          completed: false,
        },
        {
          id: "3",
          title: "Fix memory leaks",
          description: "Implement proper cleanup in problematic components",
          timeEstimate: "50 min",
          completed: false,
        },
        {
          id: "4",
          title: "Add monitoring",
          description: "Implement memory usage tracking for production",
          timeEstimate: "25 min",
          completed: false,
        },
      ],
      "DEV-127": [
        {
          id: "1",
          title: "Analyze slow queries",
          description: "Review database logs and query performance metrics",
          timeEstimate: "45 min",
          completed: false,
        },
        {
          id: "2",
          title: "Add database indexes",
          description: "Create indexes for frequently queried columns",
          timeEstimate: "30 min",
          completed: false,
        },
        {
          id: "3",
          title: "Optimize dashboard queries",
          description: "Refactor complex joins and aggregations",
          timeEstimate: "60 min",
          completed: false,
        },
        {
          id: "4",
          title: "Implement query caching",
          description: "Add Redis caching for expensive queries",
          timeEstimate: "40 min",
          completed: false,
        },
        {
          id: "5",
          title: "Performance testing",
          description: "Validate improvements with load testing",
          timeEstimate: "25 min",
          completed: false,
        },
      ],
    };

    return (
      microTaskSets[key] || [
        {
          id: "1",
          title: `Start work on ${title}`,
          description: "Begin implementation",
          timeEstimate: "30 min",
          completed: false,
        },
        {
          id: "2",
          title: "Complete core functionality",
          description: "Implement main features",
          timeEstimate: "45 min",
          completed: false,
        },
        {
          id: "3",
          title: "Testing and refinement",
          description: "Test and polish the implementation",
          timeEstimate: "25 min",
          completed: false,
        },
      ]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation streak={streak} />

      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}>
          <TicketList
            tickets={sortedTickets}
            currentFocusTicket={currentFocusTicket}
            onSelectTicket={handleSelectTicket}
          />
        </motion.div>
      </main>

      <ParkConfirmationModal
        isOpen={showParkModal}
        onClose={() => {
          setShowParkModal(false);
          setSelectedTicket(null);
        }}
        onConfirm={handleConfirmPark}
        currentTicket={currentFocusTicket}
        newTicket={selectedTicket?.key || ""}
        remainingTasks={3} // todo: calculate actual remaining tasks
      />
    </div>
  );
}
