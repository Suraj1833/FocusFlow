import CelebrationModal from '../CelebrationModal';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function CelebrationModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setIsOpen(true)}>
        Show Celebration
      </Button>
      
      <CelebrationModal 
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onNextTask={() => {
          console.log('Moving to next task');
          setIsOpen(false);
        }}
        completedTicket="DEV-123"
        newStreak={5}
      />
    </div>
  );
}