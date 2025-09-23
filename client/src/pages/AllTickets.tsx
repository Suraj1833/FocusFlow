import { useState } from 'react';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import TicketList, { TicketListItem } from '@/components/TicketList';
import ParkConfirmationModal from '@/components/ParkConfirmationModal';

export default function AllTickets() {
  //todo: remove mock functionality
  const [tickets] = useState<TicketListItem[]>([
    {
      key: 'DEV-123',
      title: 'Implement user authentication system',
      priority: 'high',
      type: 'story',
      assignee: 'John Doe',
      status: 'in-progress',
      estimate: '8h'
    },
    {
      key: 'DEV-124',
      title: 'Fix login button not responding on mobile',
      priority: 'highest',
      type: 'bug',
      assignee: 'Jane Smith',
      status: 'todo',
      estimate: '2h'
    },
    {
      key: 'DEV-125',
      title: 'Add user profile page',
      priority: 'medium',
      type: 'story',
      parent: 'EPIC-12',
      assignee: 'John Doe',
      status: 'todo',
      estimate: '5h'
    },
    {
      key: 'DEV-126',
      title: 'Update API documentation',
      priority: 'low',
      type: 'task',
      assignee: 'Mike Johnson',
      status: 'done',
      estimate: '3h'
    },
    {
      key: 'DEV-127',
      title: 'Optimize database queries',
      priority: 'medium',
      type: 'task',
      assignee: 'Sarah Wilson',
      status: 'todo',
      estimate: '6h'
    },
    {
      key: 'BUG-001',
      title: 'Memory leak in React components',
      priority: 'high',
      type: 'bug',
      assignee: 'John Doe',
      status: 'in-progress',
      estimate: '4h'
    }
  ]);

  const [currentFocusTicket] = useState('DEV-123');
  const [showParkModal, setShowParkModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<TicketListItem | null>(null);

  const streak = parseInt(localStorage.getItem('focusflow-streak') || '0');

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
      console.log('Switching focus to:', ticket.key);
    }
  };

  const handleConfirmPark = () => {
    if (selectedTicket) {
      console.log('Confirmed park and switch to:', selectedTicket.key);
      // todo: implement actual ticket switching logic
    }
    setShowParkModal(false);
    setSelectedTicket(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation streak={streak} />
      
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <TicketList 
            tickets={tickets}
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
        newTicket={selectedTicket?.key || ''}
        remainingTasks={3} // todo: calculate actual remaining tasks
      />
    </div>
  );
}