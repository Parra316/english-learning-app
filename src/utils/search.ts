// File: src/utils/search.ts
import { topics, topicVersions } from '../data/mock';
import { Topic } from '../models/types';

export const searchTopics = (query: string): Topic[] => {
  if (!query.trim()) return [];
  const lowerQuery = query.toLowerCase();
  return topics.filter((topic) => {
    const titleMatch = topic.title.toLowerCase().includes(lowerQuery);
    const summaryMatch = topic.summary.toLowerCase().includes(lowerQuery);
    const version = topicVersions.find((v) => v.topicId === topic.id);
    const contentMatch = version?.contentMd.toLowerCase().includes(lowerQuery) || false;
    return titleMatch || summaryMatch || contentMatch;
  });
};