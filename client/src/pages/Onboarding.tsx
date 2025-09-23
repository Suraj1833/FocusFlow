import { useState } from 'react';
import WelcomeScreen from '@/components/WelcomeScreen';
import ProfileSetup from '@/components/ProfileSetup';
import JIRAConnection from '@/components/JIRAConnection';

type OnboardingStep = 'welcome' | 'profile' | 'jira';

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [currentStep, setCurrentStep] = useState<OnboardingStep>('welcome');
  const [profile, setProfile] = useState<{
    name: string;
    email: string;
    role: string;
  } | null>(null);

  const handleProfileComplete = (profileData: { name: string; email: string; role: string }) => {
    setProfile(profileData);
    // Save to localStorage for persistence
    localStorage.setItem('focusflow-profile', JSON.stringify(profileData));
    setCurrentStep('jira');
  };

  const handleJIRAConnect = () => {
    // Mark onboarding as complete
    localStorage.setItem('focusflow-onboarding-complete', 'true');
    onComplete();
  };

  switch (currentStep) {
    case 'welcome':
      return (
        <WelcomeScreen 
          onContinue={() => setCurrentStep('profile')}
        />
      );
    
    case 'profile':
      return (
        <ProfileSetup 
          onContinue={handleProfileComplete}
          onBack={() => setCurrentStep('welcome')}
        />
      );
    
    case 'jira':
      return (
        <JIRAConnection 
          onConnect={handleJIRAConnect}
          onBack={() => setCurrentStep('profile')}
        />
      );
    
    default:
      return null;
  }
}