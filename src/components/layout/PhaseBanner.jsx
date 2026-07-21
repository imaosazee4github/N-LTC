import { usePhase } from '../../hooks/usePhase';
import { getTimeRemaining } from '../../utils/deadlines';

export function PhaseBanner() {
  const phase = usePhase();
  const { hours, minutes, label } = getTimeRemaining();

  const phaseConfig = {
    submission: {
      icon: '📝',
      title: 'Submission Phase',
      message: 'Submit your topics for the upcoming council meeting',
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-800'
    },
    voting: {
      icon: '🗳️',
      title: 'Voting Phase',
      message: 'Cast your votes before Thursday midnight',
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text: 'text-amber-800'
    },
    closed: {
      icon: '🔒',
      title: 'Voting Closed',
      message: 'Results are final. Next cycle opens Saturday 6am',
      bg: 'bg-gray-100',
      border: 'border-gray-200',
      text: 'text-gray-700'
    }
  };

  const config = phaseConfig[phase];

  return (
    <div className={`mx-8 mt-6 px-5 py-3.5 rounded-xl border flex items-center gap-3 ${config.bg} ${config.border} ${config.text}`}>
      <span className="text-xl">{config.icon}</span>
      <div className="text-sm">
        <strong>{config.title}</strong>
        <span className="ml-1.5 font-normal opacity-90">
          — {config.message}
        </span>
      </div>
      <div className="ml-auto bg-black/5 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap">
        <i className="far fa-clock"></i>
        {hours}h {minutes}m {label}
      </div>
    </div>
  );
}