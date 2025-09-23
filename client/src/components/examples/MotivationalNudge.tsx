import MotivationalNudge from '../MotivationalNudge';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function MotivationalNudgeExample() {
  const [showNudge, setShowNudge] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setShowNudge(true)}>
        Show Motivational Nudge
      </Button>
      
      <MotivationalNudge 
        isVisible={showNudge}
        message="You're making great progress! Keep up the excellent work!"
        onHide={() => setShowNudge(false)}
      />
    </div>
  );
}