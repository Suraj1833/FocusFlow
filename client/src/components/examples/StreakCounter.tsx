import StreakCounter from '../StreakCounter';

export default function StreakCounterExample() {
  return (
    <div className="p-6 space-y-4">
      <StreakCounter streak={0} />
      <StreakCounter streak={3} />
      <StreakCounter streak={7} />
      <StreakCounter streak={15} />
    </div>
  );
}