export const sortTopicsByPoints = (topics) => {
  return [...topics]
    .filter(t => t.status === 'active')
    .sort((a, b) => b.points - a.points);
};

export const getTopTopics = (topics, limit = 10) => {
  return sortTopicsByPoints(topics).slice(0, limit);
};