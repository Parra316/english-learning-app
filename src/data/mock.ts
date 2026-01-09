// File: src/data/mock.ts
import {
  Language,
  Level,
  Unit,
  Topic,
  TopicVersion,
  Tag,
  TopicTag,
  UserTopicState,
  UserLanguageProgress,
  FlashCard,
  CardReview,
  DailyProgress,
} from '../models/types';

export const languages: Language[] = [
  { id: 'lang_1', name: 'Inglés', code: 'en', flag: '🇬🇧', color: '#FF6B6B' },
  { id: 'lang_2', name: 'Japonés', code: 'ja', flag: '🇯🇵', color: '#E91E63' },
  { id: 'lang_3', name: 'Alemán', code: 'de', flag: '🇩🇪', color: '#FF9800' },
];

export const userLanguageProgress: UserLanguageProgress[] = [
  {
    languageId: 'lang_1',
    currentLevel: 'B1',
    streakDays: 12,
    todayMinutes: 10,
    totalMinutes: 540,
    progressPercentage: 60,
  },
  {
    languageId: 'lang_2',
    currentLevel: 'A2',
    streakDays: 5,
    todayMinutes: 2,
    totalMinutes: 150,
    progressPercentage: 30,
  },
  {
    languageId: 'lang_3',
    currentLevel: 'A1',
    streakDays: 0,
    todayMinutes: 0,
    totalMinutes: 0,
    progressPercentage: 0,
  },
];

export const levels: Level[] = [
  { id: 'lvl_1', languageId: 'lang_1', level: 'A1', name: 'Beginner', description: 'Basic user', orderIndex: 1, isUnlocked: true, progress: 100 },
  { id: 'lvl_2', languageId: 'lang_1', level: 'A2', name: 'Elementary', description: 'Basic user', orderIndex: 2, isUnlocked: true, progress: 100 },
  { id: 'lvl_3', languageId: 'lang_1', level: 'B1', name: 'Intermediate', description: 'Independent user', orderIndex: 3, isUnlocked: true, progress: 45 },
  { id: 'lvl_4', languageId: 'lang_1', level: 'B2', name: 'Upper Intermediate', description: 'Independent user', orderIndex: 4, isUnlocked: false, progress: 0 },
  { id: 'lvl_5', languageId: 'lang_1', level: 'C1', name: 'Advanced', description: 'Proficient user', orderIndex: 5, isUnlocked: false, progress: 0 },
  { id: 'lvl_6', languageId: 'lang_1', level: 'C2', name: 'Mastery', description: 'Proficient user', orderIndex: 6, isUnlocked: false, progress: 0 },
];

export const units: Unit[] = [
  { id: 'unit_1', levelId: 'lvl_1', title: 'Introduction to English', description: 'Basics', orderIndex: 1 },
  { id: 'unit_2', levelId: 'lvl_1', title: 'Personal Information', description: 'Introduce yourself', orderIndex: 2 },
  { id: 'unit_3', levelId: 'lvl_2', title: 'Past Tenses', description: 'Talking about the past', orderIndex: 1 },
  { id: 'unit_4', levelId: 'lvl_3', title: 'Conditionals', description: 'If clauses', orderIndex: 1 },
];

export const topics: Topic[] = [
  { id: 'topic_1', unitId: 'unit_1', category: 'GRAMMAR', slug: 'present-simple', title: 'Present Simple', summary: 'Basic present tense for habits and facts', orderIndex: 1, status: 'PUBLISHED' },
  { id: 'topic_2', unitId: 'unit_1', category: 'GRAMMAR', slug: 'articles', title: 'Articles (a, an, the)', summary: 'When to use definite and indefinite articles', orderIndex: 2, status: 'PUBLISHED' },
  { id: 'topic_3', unitId: 'unit_1', category: 'VOCABULARY', slug: 'greetings', title: 'Greetings and Introductions', summary: 'Common ways to say hello', orderIndex: 3, status: 'PUBLISHED' },
  { id: 'topic_4', unitId: 'unit_2', category: 'GRAMMAR', slug: 'possessive-adjectives', title: 'Possessive Adjectives', summary: 'My, your, his, her...', orderIndex: 1, status: 'PUBLISHED' },
  { id: 'topic_5', unitId: 'unit_3', category: 'GRAMMAR', slug: 'past-simple', title: 'Past Simple', summary: 'Regular and irregular verbs', orderIndex: 1, status: 'PUBLISHED' },
  { id: 'topic_6', unitId: 'unit_4', category: 'GRAMMAR', slug: 'first-conditional', title: 'First Conditional', summary: 'If + present, will + infinitive', orderIndex: 1, status: 'PUBLISHED' },
];

export const topicVersions: TopicVersion[] = [
  {
    id: 'ver_1',
    topicId: 'topic_1',
    versionNumber: 1,
    publishedAt: '2024-01-15T10:00:00Z',
    contentMd: `# Present Simple

## Definition
The present simple tense is used to describe habits, general truths, repeated actions, and permanent situations.

## Rules
1. Form: Subject + base verb (+ s/es for third person singular)
2. Negative: Subject + do/does + not + base verb
3. Question: Do/Does + subject + base verb?

## Examples
- I play tennis every weekend.
- She works in a hospital.
- They don't like coffee.
- Do you speak English?

## Notes
Common mistakes:
- Forgetting to add -s/-es for third person singular
- Using -s/-es with I, you, we, they

## Related Topics
- Present Continuous
- Adverbs of Frequency

## Glossary
- **Base verb**: The infinitive form without "to"
- **Third person singular**: He, she, it`,
  },
];

export const tags: Tag[] = [
  { id: 'tag_1', name: 'Verbs', slug: 'verbs' },
  { id: 'tag_2', name: 'Tenses', slug: 'tenses' },
  { id: 'tag_3', name: 'Basic', slug: 'basic' },
  { id: 'tag_4', name: 'Conversation', slug: 'conversation' },
  { id: 'tag_5', name: 'Nouns', slug: 'nouns' },
];

export const topicTags: TopicTag[] = [
  { topicId: 'topic_1', tagId: 'tag_1' },
  { topicId: 'topic_1', tagId: 'tag_2' },
  { topicId: 'topic_1', tagId: 'tag_3' },
  { topicId: 'topic_2', tagId: 'tag_5' },
  { topicId: 'topic_2', tagId: 'tag_3' },
  { topicId: 'topic_3', tagId: 'tag_4' },
  { topicId: 'topic_3', tagId: 'tag_3' },
];

export let userTopicStates: UserTopicState[] = [
  { topicId: 'topic_1', isFavorite: true, readState: 'COMPLETED', progressPct: 100, lastOpenedAt: '2024-01-20T14:30:00Z' },
  { topicId: 'topic_2', isFavorite: false, readState: 'IN_PROGRESS', progressPct: 60, lastOpenedAt: '2024-01-21T10:00:00Z' },
  { topicId: 'topic_3', isFavorite: true, readState: 'NOT_STARTED', progressPct: 0, lastOpenedAt: '2024-01-19T08:00:00Z' },
];

// Flashcards para el sistema de repaso espaciado
export const flashCards: FlashCard[] = [
  {
    id: 'card_1',
    topicId: 'topic_1',
    front: 'Me levanto temprano todos los días.',
    back: 'I wake up early every day.',
    example: 'Presente Simple - Hábitos diarios',
    audioUrl: undefined,
  },
  {
    id: 'card_2',
    topicId: 'topic_1',
    front: 'Ella trabaja en un hospital.',
    back: 'She works in a hospital.',
    example: 'Presente Simple - Tercera persona singular',
    audioUrl: undefined,
  },
  {
    id: 'card_3',
    topicId: 'topic_2',
    front: 'Tengo un coche.',
    back: 'I have a car.',
    example: 'Artículo indefinido',
    audioUrl: undefined,
  },
  {
    id: 'card_4',
    topicId: 'topic_2',
    front: 'El sol sale por el este.',
    back: 'The sun rises in the east.',
    example: 'Artículo definido',
    audioUrl: undefined,
  },
  {
    id: 'card_5',
    topicId: 'topic_3',
    front: 'Hola, ¿cómo estás?',
    back: 'Hello, how are you?',
    example: 'Saludo informal',
    audioUrl: undefined,
  },
];

export const cardReviews: CardReview[] = [
  {
    cardId: 'card_1',
    userId: 'user_1',
    nextReviewDate: '2024-01-25T10:00:00Z',
    interval: 2,
    easeFactor: 2.5,
    reviewCount: 5,
    lastReviewDate: '2024-01-23T10:00:00Z',
  },
  {
    cardId: 'card_2',
    userId: 'user_1',
    nextReviewDate: '2024-01-24T10:00:00Z',
    interval: 1,
    easeFactor: 2.3,
    reviewCount: 3,
    lastReviewDate: '2024-01-23T11:00:00Z',
  },
];

export const dailyProgress: DailyProgress[] = [
  { date: '2024-01-15', completed: true, minutesStudied: 25 },
  { date: '2024-01-16', completed: true, minutesStudied: 30 },
  { date: '2024-01-17', completed: true, minutesStudied: 20 },
  { date: '2024-01-18', completed: false, minutesStudied: 0 },
  { date: '2024-01-19', completed: true, minutesStudied: 15 },
  { date: '2024-01-20', completed: true, minutesStudied: 35 },
  { date: '2024-01-21', completed: true, minutesStudied: 10 },
];