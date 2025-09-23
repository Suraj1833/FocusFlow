import JIRAConnection from '../JIRAConnection';

export default function JIRAConnectionExample() {
  return (
    <JIRAConnection 
      onConnect={() => console.log('JIRA connected successfully')}
      onBack={() => console.log('Back to profile setup')}
    />
  );
}