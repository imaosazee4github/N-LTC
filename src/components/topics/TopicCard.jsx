import { useState } from 'react';
import { VOTE_OPTIONS } from '../../utils/constants';
import { useAuth } from '../../hooks/useAuth';
import { useVoting } from '../../hooks/useVoting';

export function TopicCard({ topic, rank, isResolved }) {
  const { user } = useAuth();
  const { castVote } = useVoting();
  const [selectedPoints, setSelectedPoints] = useState(3);
  const [hasVoted, setHasVoted] = useState(false);
  const [isVoting, setIsVoting] = useState(false);

  // Determine if current user has voted (mock for now)
  const userHasVoted = topic.voterIds?.includes(user?.uid) || false;

  const getRankStyle = () => {
    if (rank === 1) return 'bg-amber-50 text-amber-500';
    if (rank === 2) return 'bg-gray-100 text-gray-500';
    if (rank === 3) return 'bg-amber-50 text-amber-600';
    return 'bg-gray-50 text-gray-400';
  };

  const getRankIcon = () => {
    if (rank === 1) return '🔥';
    if (rank === 2) return '⭐';
    if (rank === 3) return '🥉';
    return null;
  };

  const handleVote = async () => {
    if (!user) {
      alert('Please sign in to vote');
      return;
    }

    if (userHasVoted || hasVoted) {
      alert('You have already voted on this topic');
      return;
    }

    setIsVoting(true);
    try {
      await castVote(topic.id, selectedPoints);
      setHasVoted(true);
    } catch (error) {
      console.error('Vote error:', error);
      alert('Failed to cast vote. Please try again.');
    } finally {
      setIsVoting(false);
    }
  };

  return (
    <div className={`bg-white border rounded-2xl p-4 transition-all hover:border-gray-300 hover:shadow-sm ${
      isResolved ? 'border-gray-200 opacity-60 bg-gray-50' : 'border-gray-200'
    }`}>
      <div className="flex gap-4">
        {/* Rank */}
        <div className={`w-9 min-w-9 flex flex-col items-center justify-center font-bold text-lg rounded-lg ${getRankStyle()}`}>
          <span>{rank}</span>
          {getRankIcon() && <span className="text-sm">{getRankIcon()}</span>}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-0.5">
            <span className={`font-semibold text-base ${isResolved ? 'line-through text-gray-500' : 'text-gray-900'}`}>
              {topic.title}
            </span>
            <div className="flex gap-1.5 flex-wrap">
              {rank === 1 && !isResolved && (
                <span className="bg-red-100 text-red-700 text-xs font-semibold px-2.5 py-0.5 rounded-full">🔥 Hot</span>
              )}
              {!isResolved && (
                <span className="bg-amber-100 text-amber-700 text-xs font-semibold px-2.5 py-0.5 rounded-full">⏳ Pending</span>
              )}
              {rank === 2 && !isResolved && (
                <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-2.5 py-0.5 rounded-full">🆕 New</span>
              )}
              {isResolved && (
                <span className="bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-0.5 rounded-full">✅ Resolved</span>
              )}
            </div>
          </div>
          <p className={`text-sm ${isResolved ? 'text-gray-400' : 'text-gray-500'} mt-0.5 line-clamp-2`}>
            {topic.description}
          </p>
          <div className="flex items-center gap-4 mt-2 text-xs text-gray-400 flex-wrap">
            <span><i className="far fa-user mr-1"></i> {topic.submittedBy || 'Anonymous'}</span>
            <span><i className="far fa-calendar-alt mr-1"></i> {topic.submittedAt || 'Just now'}</span>
            <span className="text-gray-300">|</span>
            <span><i className="far fa-comment mr-1"></i> {topic.commentCount || 0} comments</span>
            <span><i className="fas fa-users mr-1"></i> {topic.voterCount || 0} voters</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col items-end justify-between min-w-[100px] gap-1.5">
          <div className="flex items-center gap-1.5 font-bold text-xl text-gray-900">
            {topic.points || 0}
            <span className="font-normal text-xs text-gray-400">pts</span>
            {!isResolved && topic.trend === 'up' && <span className="text-green-500 text-sm"><i className="fas fa-arrow-up"></i></span>}
            {!isResolved && topic.trend === 'down' && <span className="text-red-500 text-sm"><i className="fas fa-arrow-down"></i></span>}
          </div>
          {!isResolved ? (
            userHasVoted || hasVoted ? (
              <button className="px-4 py-1.5 bg-green-500 text-white rounded-lg text-xs font-semibold cursor-default" disabled>
                <i className="fas fa-check mr-1"></i> Voted
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <select
                  value={selectedPoints}
                  onChange={(e) => setSelectedPoints(Number(e.target.value))}
                  className="px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs font-medium bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none"
                  disabled={isVoting}
                >
                  {VOTE_OPTIONS.map(pts => (
                    <option key={pts} value={pts}>{pts} {pts === 1 ? 'pt' : 'pts'}</option>
                  ))}
                </select>
                <button
                  onClick={handleVote}
                  disabled={isVoting}
                  className="px-4 py-1.5 bg-indigo-500 text-white rounded-lg text-xs font-semibold hover:bg-indigo-600 hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isVoting ? '...' : 'Vote'}
                </button>
              </div>
            )
          ) : (
            <span className="text-xs text-gray-400">
              <i className="fas fa-check-circle text-green-500 mr-1"></i> Completed
            </span>
          )}
        </div>
      </div>
    </div>
  );
}