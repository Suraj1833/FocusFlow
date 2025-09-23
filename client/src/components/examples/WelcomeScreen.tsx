import WelcomeScreen from '../WelcomeScreen';

export default function WelcomeScreenExample() {
  return (
    <WelcomeScreen 
      onContinue={() => console.log('Continue to profile setup')}
    />
  );
}