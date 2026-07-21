import { useAuth } from './useAuth';
import { useTopics } from './useTopics';
import { doc, updateDoc, increment, arrayUnion } from 'firebase/firestore';
import { db } from '../firebase';

export function useVoting() {
  const { user } = useAuth();
  const { updateTopic } = useTopics();

  const castVote = async (topicId, points) => {
    if (!user) {
      alert('Please sign in to vote');
      return;
    }

    try {
      // Get reference to the topic document
      const topicRef = doc(db, 'topics', topicId);
      
      // Update the topic with:
      // - Add points to total
      // - Add user to voterIds array
      // - Increment voter count
      await updateDoc(topicRef, {
        points: increment(points),
        voterIds: arrayUnion(user.uid),
        voterCount: increment(1)
      });
      
      console.log('✅ Vote cast successfully!');
    } catch (error) {
      console.error('Error casting vote:', error);
      alert('Failed to cast vote. Please try again.');
    }
  };

  return { castVote };
}