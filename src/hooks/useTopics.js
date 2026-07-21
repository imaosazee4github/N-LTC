// import { useEffect, useState } from 'react';
// import { collection, query, onSnapshot, addDoc, updateDoc, doc } from 'firebase/firestore';
// import { db } from '../firebase';

// export function useTopics() {
//   const [topics, setTopics] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const q = query(collection(db, 'topics'));
//     const unsubscribe = onSnapshot(q, (snapshot) => {
//       const topicsData = [];
//       snapshot.forEach((doc) => {
//         topicsData.push({ id: doc.id, ...doc.data() });
//       });
//       setTopics(topicsData);
//       setLoading(false);
//     });

//     return unsubscribe;
//   }, []);

//   const addTopic = async (topicData) => {
//     try {
//       const docRef = await addDoc(collection(db, 'topics'), {
//         ...topicData,
//         points: 0,
//         voterIds: [],
//         commentCount: 0,
//         voterCount: 0,
//         status: 'active',
//         createdAt: new Date()
//       });
//       return docRef.id;
//     } catch (error) {
//       console.error('Error adding topic:', error);
//       throw error;
//     }
//   };

//   const updateTopic = async (topicId, updates) => {
//     try {
//       await updateDoc(doc(db, 'topics', topicId), updates);
//     } catch (error) {
//       console.error('Error updating topic:', error);
//       throw error;
//     }
//   };

//   return { topics, loading, addTopic, updateTopic };
// }

import { useEffect, useState } from 'react';
import { collection, query, onSnapshot, addDoc, updateDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';

export function useTopics() {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'topics'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const topicsData = [];
      snapshot.forEach((doc) => {
        topicsData.push({ id: doc.id, ...doc.data() });
      });
      setTopics(topicsData);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const addTopic = async (topicData) => {
    try {
      const docRef = await addDoc(collection(db, 'topics'), {
        ...topicData,
        points: 0,
        voterIds: [],
        commentCount: 0,
        voterCount: 0,
        status: 'active',
        createdAt: new Date()
      });
      return docRef.id;
    } catch (error) {
      console.error('Error adding topic:', error);
      throw error;
    }
  };

  const updateTopic = async (topicId, updates) => {
    try {
      await updateDoc(doc(db, 'topics', topicId), updates);
    } catch (error) {
      console.error('Error updating topic:', error);
      throw error;
    }
  };

  return { topics, loading, addTopic, updateTopic };
}