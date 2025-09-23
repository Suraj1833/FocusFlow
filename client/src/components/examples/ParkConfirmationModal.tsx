import ParkConfirmationModal from '../ParkConfirmationModal';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function ParkConfirmationModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setIsOpen(true)}>
        Show Park Confirmation
      </Button>
      
      <ParkConfirmationModal 
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onConfirm={() => {
          console.log('Confirmed park and switch');
          setIsOpen(false);
        }}
        currentTicket="DEV-123"
        newTicket="DEV-124"
        remainingTasks={3}
      />
    </div>
  );
}