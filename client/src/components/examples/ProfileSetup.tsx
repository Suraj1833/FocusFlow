import ProfileSetup from '../ProfileSetup';

export default function ProfileSetupExample() {
  return (
    <ProfileSetup 
      onContinue={(profile) => console.log('Profile created:', profile)}
      onBack={() => console.log('Back to welcome')}
    />
  );
}