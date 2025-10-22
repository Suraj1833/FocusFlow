import FocusCard, { JIRATicket } from "../FocusCard";

//todo: remove mock functionality
const mockTicket: any = {
  key: "DEV-123",
  title: "Implement user authentication system",
  description:
    "Create a secure login and registration system with JWT tokens and password hashing.",
  priority: "high",
  assignee: "John Doe",
  assignedBy: "John Smith",
  type: "story",
  dueDate: "Today",
  estimate: "8h",
  whySelected: "High Priority • Due Today",
  microTasks: [
    {
      id: "1",
      title: "Set up authentication middleware",
      description: "Configure JWT middleware for route protection",
      timeEstimate: "45 min",
      completed: true,
    },
    {
      id: "2",
      title: "Create login API endpoint",
      description: "Build POST /api/login with email/password validation",
      timeEstimate: "30 min",
      completed: true,
    },
    {
      id: "3",
      title: "Implement password hashing",
      description: "Use bcrypt for secure password storage and comparison",
      timeEstimate: "25 min",
      completed: false,
    },
    {
      id: "4",
      title: "Build registration form",
      description: "Create React form with validation and error handling",
      timeEstimate: "40 min",
      completed: false,
    },
    {
      id: "5",
      title: "Add login form UI",
      description: "Design and implement user-friendly login interface",
      timeEstimate: "35 min",
      completed: false,
    },
  ],
};

export default function FocusCardExample() {
  return (
    <div className="p-6">
      <FocusCard
        ticket={mockTicket}
        onTaskComplete={(taskId) => console.log("Task completed:", taskId)}
        onAllTasksComplete={() => console.log("All tasks completed!")}
      />
    </div>
  );
}
