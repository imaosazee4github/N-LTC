import { useState } from 'react';
import { useTopics } from '../../hooks/useTopics';
import { usePhase } from '../../hooks/usePhase';
import { TopicCard } from './TopicCard';
import { TopicSubmission } from './TopicSubmission';

export function TopicList() {
  const { topics, loading } = useTopics();
  const phase = usePhase();
  const [activeTab, setActiveTab] = useState('active');

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-500">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
        Loading topics...
      </div>
    );
  }

  const activeTopics = topics.filter(t => t.status === 'active' || !t.status);
  const resolvedTopics = topics.filter(t => t.status === 'resolved');
  
  const displayedTopics = activeTab === 'active' ? activeTopics : resolvedTopics;

  // Sort by points (highest first)
  const sortedTopics = [...displayedTopics].sort((a, b) => (b.points || 0) - (a.points || 0));

  return (
    <div className="px-8 py-6">
      {/* Tabs */}
      <div className="flex border-b-2 border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab('active')}
          className={`px-5 py-3 font-medium text-sm flex items-center gap-2 transition-all ${
            activeTab === 'active'
              ? 'text-indigo-500 border-b-2 border-indigo-500 -mb-[2px]'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <i className="fas fa-list-ul"></i> Active Topics
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
            activeTab === 'active' ? 'bg-indigo-50 text-indigo-500' : 'bg-gray-100 text-gray-500'
          }`}>
            {activeTopics.length}
          </span>
        </button>
        <button
          onClick={() => setActiveTab('resolved')}
          className={`px-5 py-3 font-medium text-sm flex items-center gap-2 transition-all ${
            activeTab === 'resolved'
              ? 'text-indigo-500 border-b-2 border-indigo-500 -mb-[2px]'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <i className="fas fa-check-circle"></i> Resolved
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
            activeTab === 'resolved' ? 'bg-indigo-50 text-indigo-500' : 'bg-gray-100 text-gray-500'
          }`}>
            {resolvedTopics.length}
          </span>
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-5 py-3 font-medium text-sm flex items-center gap-2 transition-all ${
            activeTab === 'history'
              ? 'text-indigo-500 border-b-2 border-indigo-500 -mb-[2px]'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <i className="fas fa-chart-bar"></i> History
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
            activeTab === 'history' ? 'bg-indigo-50 text-indigo-500' : 'bg-gray-100 text-gray-500'
          }`}>
            0
          </span>
        </button>
      </div>

      {/* Topic Cards */}
      <div className="space-y-3">
        {sortedTopics.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <i className="fas fa-inbox text-4xl mb-3 block"></i>
            No topics yet. Be the first to suggest one!
          </div>
        ) : (
          sortedTopics.map((topic, index) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              rank={index + 1}
              isResolved={topic.status === 'resolved'}
            />
          ))
        )}
      </div>

      {/* Submission Form - only show in submission phase */}
      {phase === 'submission' && activeTab === 'active' && <TopicSubmission />}
    </div>
  );
}