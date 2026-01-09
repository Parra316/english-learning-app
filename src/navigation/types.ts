export type RootStackParamList = {
  MainTabs: undefined;
  LanguageLevels: { languageId: string };
  Units: { levelId: string };
  Topics: { levelId: string; unitId: string };
  TopicReader: { topicId: string };
};

export type MainTabParamList = {
  Home: undefined;
  Progress: undefined;
  Search: undefined;
  Library: undefined;
  Review: undefined;
};