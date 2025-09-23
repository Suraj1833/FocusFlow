import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import FocusCard, { JIRATicket, MicroTask } from '@/components/FocusCard';
import StreakCounter from '@/components/StreakCounter';
import CelebrationModal from '@/components/CelebrationModal';
import Navigation from '@/components/Navigation';

export default function Dashboard() {
  //todo: remove mock functionality
  const [currentTicket, setCurrentTicket] = useState<JIRATicket>({
    key: 'DEV-123',
    title: 'Implement user authentication system',
    description: 'Create a secure login and registration system with JWT tokens and password hashing for the web application.',
    priority: 'high',
    type: 'story',
    dueDate: 'Today',
    estimate: '8h',
    whySelected: 'High Priority • Due Today • Score 8.2',
    microTasks: [
      {
        id: '1',
        title: 'Set up authentication middleware',
        description: 'Configure JWT middleware for route protection',
        timeEstimate: '45 min',
        completed: false
      },
      {
        id: '2', 
        title: 'Create login API endpoint',
        description: 'Build POST /api/login with email/password validation',
        timeEstimate: '30 min',
        completed: false
      },
      {
        id: '3',
        title: 'Implement password hashing',
        description: 'Use bcrypt for secure password storage and comparison',
        timeEstimate: '25 min',
        completed: false
      },
      {
        id: '4',
        title: 'Build registration form',
        description: 'Create React form with validation and error handling', 
        timeEstimate: '40 min',
        completed: false
      },
      {
        id: '5',
        title: 'Add login form UI',
        description: 'Design and implement user-friendly login interface',
        timeEstimate: '35 min', 
        completed: false
      }
    ]
  });

  const [streak, setStreak] = useState(() => {
    return parseInt(localStorage.getItem('focusflow-streak') || '0');
  });
  
  const [showCelebration, setShowCelebration] = useState(false);
  
  // Save streak to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('focusflow-streak', streak.toString());
  }, [streak]);

  const handleTaskComplete = (taskId: string) => {
    setCurrentTicket(prev => ({
      ...prev,
      microTasks: prev.microTasks.map(task => 
        task.id === taskId ? { ...task, completed: true } : task
      )
    }));
  };

  const handleAllTasksComplete = () => {
    // Increment streak
    const newStreak = streak + 1;
    setStreak(newStreak);
    
    // Show celebration modal
    setShowCelebration(true);
  };

  const handleNextTask = () => {
    //todo: remove mock functionality - implement real next task logic
    setCurrentTicket({
      key: 'DEV-124',
      title: 'Fix login button not responding on mobile',
      description: 'The login button does not respond to touch events on mobile devices running iOS Safari.',
      priority: 'highest',
      type: 'bug',
      dueDate: 'Today',
      estimate: '2h',
      whySelected: 'Critical Bug • Mobile Users Affected',
      microTasks: [
        {
          id: '6',
          title: 'Reproduce the bug on mobile',
          description: 'Test login button on various mobile devices and browsers',
          timeEstimate: '15 min',
          completed: false
        },
        {
          id: '7',
          title: 'Check touch event handlers',
          description: 'Inspect the button click handlers and touch event listeners',
          timeEstimate: '20 min', 
          completed: false
        },
        {
          id: '8',
          title: 'Fix touch event handling',
          description: 'Update button component to properly handle touch events',
          timeEstimate: '30 min',
          completed: false
        },
        {
          id: '9',
          title: 'Test on multiple devices',
          description: 'Verify fix works across different mobile devices and browsers',
          timeEstimate: '25 min',
          completed: false
        }
      ]
    });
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
          className="space-y-2"
        >
          <h1 className="text-3xl font-bold">Today's Focus</h1>
          <p className="text-muted-foreground">
            Your AI-selected task is ready. Complete all microtasks to build your streak!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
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
              transition={{ delay: 0.2, duration: 0.5 }}
            >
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