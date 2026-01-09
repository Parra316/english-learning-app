// File: src/data/repository.ts
import {
  languages,
  userLanguageProgress,
  levels,
  units,
  topics,
  topicVersions,
  tags,
  topicTags,
  userTopicStates,
  flashCards,
  cardReviews,
  dailyProgress,
} from './mock';
import {
  Language,
  UserLanguageProgress,
  Level,
  Unit,
  Topic,
  TopicVersion,
  Tag,
  UserTopicState,
  FlashCard,
  CardReview,
  DailyProgress,
} from '../models/types';

// Funciones de idiomas
export const getLanguages = (): Language[] => languages;

export const getLanguageById = (languageId: string): Language | undefined =>
  languages.find((l) => l.id === languageId);

export const getUserLanguageProgress = (languageId: string): UserLanguageProgress | undefined =>
  userLanguageProgress.find((p) => p.languageId === languageId);

export const getAllUserLanguageProgress = (): UserLanguageProgress[] => userLanguageProgress;

// Funciones de niveles
export const getLevels = (): Level[] => levels;

export const getLevelsByLanguage = (languageId: string): Level[] =>
  levels.filter((l) => l.languageId === languageId).sort((a, b) => a.orderIndex - b.orderIndex);

export const getLevelById = (levelId: string): Level | undefined =>
  levels.find((l) => l.id === levelId);

// Funciones de unidades
export const getUnitsByLevel = (levelId: string): Unit[] =>
  units.filter((u) => u.levelId === levelId).sort((a, b) => a.orderIndex - b.orderIndex);

export const getUnitById = (unitId: string): Unit | undefined =>
  units.find((u) => u.id === unitId);

// Funciones de tópicos
export const getTopicsByUnit = (unitId: string): Topic[] =>
  topics.filter((t) => t.unitId === unitId && t.status === 'PUBLISHED').sort((a, b) => a.orderIndex - b.orderIndex);

export const getTopicById = (topicId: string): Topic | undefined =>
  topics.find((t) => t.id === topicId);

export const getTopicVersion = (topicId: string): TopicVersion | undefined =>
  topicVersions.find((v) => v.topicId === topicId);

export const getTagsByTopic = (topicId: string): Tag[] => {
  const tagIds = topicTags.filter((tt) => tt.topicId === topicId).map((tt) => tt.tagId);
  return tags.filter((t) => tagIds.includes(t.id));
};

export const getAllTags = (): Tag[] => tags;

// Funciones de estado de usuario
export const getUserTopicState = (topicId: string): UserTopicState => {
  const state = userTopicStates.find((s) => s.topicId === topicId);
  if (state) return state;
  const newState: UserTopicState = {
    topicId,
    isFavorite: false,
    readState: 'NOT_STARTED',
    progressPct: 0,
    lastOpenedAt: new Date().toISOString(),
  };
  userTopicStates.push(newState);
  return newState;
};

export const toggleFavorite = (topicId: string): void => {
  const state = getUserTopicState(topicId);
  state.isFavorite = !state.isFavorite;
};

export const markAsRead = (topicId: string): void => {
  const state = getUserTopicState(topicId);
  state.readState = 'COMPLETED';
  state.progressPct = 100;
  state.lastOpenedAt = new Date().toISOString();
};

export const updateProgress = (topicId: string, progressPct: number): void => {
  const state = getUserTopicState(topicId);
  state.progressPct = progressPct;
  if (progressPct > 0 && state.readState === 'NOT_STARTED') {
    state.readState = 'IN_PROGRESS';
  }
  state.lastOpenedAt = new Date().toISOString();
};

export const getFavoriteTopics = (): Topic[] => {
  const favoriteIds = userTopicStates.filter((s) => s.isFavorite).map((s) => s.topicId);
  return topics.filter((t) => favoriteIds.includes(t.id));
};

export const getRecentTopics = (): Topic[] => {
  const sorted = [...userTopicStates].sort((a, b) => 
    new Date(b.lastOpenedAt).getTime() - new Date(a.lastOpenedAt).getTime()
  );
  const recentIds = sorted.slice(0, 10).map((s) => s.topicId);
  return topics.filter((t) => recentIds.includes(t.id));
};

export const getCompletedTopics = (): Topic[] => {
  const completedIds = userTopicStates.filter((s) => s.readState === 'COMPLETED').map((s) => s.topicId);
  return topics.filter((t) => completedIds.includes(t.id));
};

// Funciones de flashcards
export const getFlashCards = (): FlashCard[] => flashCards;

export const getFlashCardsByTopic = (topicId: string): FlashCard[] =>
  flashCards.filter((c) => c.topicId === topicId);

export const getFlashCardById = (cardId: string): FlashCard | undefined =>
  flashCards.find((c) => c.id === cardId);

export const getCardReview = (cardId: string): CardReview | undefined =>
  cardReviews.find((r) => r.cardId === cardId);

export const getDueCards = (): FlashCard[] => {
  const now = new Date();
  const dueCardIds = cardReviews
    .filter((r) => new Date(r.nextReviewDate) <= now)
    .map((r) => r.cardId);
  return flashCards.filter((c) => dueCardIds.includes(c.id));
};

export const getDailyProgress = (): DailyProgress[] => dailyProgress;

export const getTodayProgress = (): DailyProgress | undefined => {
  const today = new Date().toISOString().split('T')[0];
  return dailyProgress.find((p) => p.date === today);
};