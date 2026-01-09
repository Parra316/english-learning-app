// File: src/models/types.ts
export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type ReadState = 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';

export type TopicCategory = 'GRAMMAR' | 'VOCABULARY';

export type ReviewDifficulty = 'EASY' | 'GOOD' | 'HARD';

export interface Language {
  id: string;
  name: string;
  code: string;
  flag: string;
  color: string;
}

export interface UserLanguageProgress {
  languageId: string;
  currentLevel: CEFRLevel;
  streakDays: number;
  todayMinutes: number;
  totalMinutes: number;
  progressPercentage: number;
}

export interface Level {
  id: string;
  languageId: string;
  level: CEFRLevel;
  name: string;
  description: string;
  orderIndex: number;
  isUnlocked: boolean;
  progress: number;
}

export interface Unit {
  id: string;
  levelId: string;
  title: string;
  description: string;
  orderIndex: number;
}

export interface Topic {
  id: string;
  unitId: string;
  category: TopicCategory;
  slug: string;
  title: string;
  summary: string;
  difficulty?: number;
  orderIndex: number;
  status: 'DRAFT' | 'PUBLISHED';
}

export interface TopicVersion {
  id: string;
  topicId: string;
  versionNumber: number;
  contentMd: string;
  publishedAt: string;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
}

export interface TopicTag {
  topicId: string;
  tagId: string;
}

export interface UserTopicState {
  topicId: string;
  isFavorite: boolean;
  readState: ReadState;
  progressPct: number;
  lastOpenedAt: string;
}

// Sistema de Repaso Espaciado (SRS)
export interface FlashCard {
  id: string;
  topicId: string;
  front: string;
  back: string;
  example?: string;
  audioUrl?: string;
}

export interface CardReview {
  cardId: string;
  userId: string;
  nextReviewDate: string;
  interval: number; // días hasta próxima revisión
  easeFactor: number;
  reviewCount: number;
  lastReviewDate: string;
}

export interface DailyProgress {
  date: string;
  completed: boolean;
  minutesStudied: number;
}