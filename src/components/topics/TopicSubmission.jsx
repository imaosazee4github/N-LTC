import { useState } from 'react';
import { useTopics } from '../../hooks/useTopics';
import { useAuth } from '../../hooks/useAuth';

export function TopicSubmission() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addTopic } = useTopics();
  const { user } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert('Please fill in both title and description');
      return;
    }

    setIsSubmitting(true);
    try {
      await addTopic({
        title: title.trim(),
        description: description.trim(),
        submittedBy: user?.displayName || user?.email || 'Anonymous',
        submittedAt: new Date().toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit'
        }),
        points: 0,
        voterCount: 0,
        commentCount: 0,
        status: 'active',
        trend: 'neutral'
      });
      setTitle('');
      setDescription('');
    } catch (error) {
      console.error('Error submitting topic:', error);
      alert('Failed to submit topic. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mt-6 pt-6 border-t border-gray-200">
      <div className="flex items-center gap-3 mb-3.5">
        <i className="fas fa-plus-circle text-indigo-500 text-xl"></i>
        <span className="font-semibold text-base text-gray-800">Suggest a New Topic</span>
        <span className="text-xs text-gray-400 ml-auto">
          <i className="far fa-clock mr-1"></i> Submissions close Thu at 12pm
        </span>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="Topic title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition"
          required
        />
        <textarea
          placeholder="Describe the topic in detail..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition resize-y min-h-[56px]"
          required
        />
        <button
          type="submit"
          disabled={isSubmitting || !title.trim() || !description.trim()}
          className="px-8 py-3 bg-indigo-500 text-white rounded-xl text-sm font-semibold hover:bg-indigo-600 hover:shadow-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed self-start flex items-center gap-2"
        >
          <i className="fas fa-paper-plane"></i>
          {isSubmitting ? 'Submitting...' : 'Submit Topic'}
        </button>
      </form>
    </div>
  );
}