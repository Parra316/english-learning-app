// File: src/screens/SearchScreen.tsx
import React, { useState } from 'react';
import { View, FlatList, Text, StyleSheet, useColorScheme, ScrollView } from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';
import { getAllTags, getLevels, getTagsByTopic, getUserTopicState } from '../data/repository';
import { searchTopics } from '../utils/search';
import SearchBar from '../components/SearchBar';
import FilterChip from '../components/FilterChip';
import TopicItem from '../components/TopicItem';
import EmptyState from '../components/EmptyState';
import { theme } from '../theme';
import { CEFRLevel, TopicCategory } from '../models/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Search'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function SearchScreen({ navigation }: Props) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const colors = isDark ? theme.colors.dark : theme.colors.light;
  const [query, setQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<TopicCategory | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const allTags = getAllTags();
  const levels = getLevels();
  const results = searchTopics(query);

  const filteredResults = results.filter((topic) => {
    const matchesLevel = selectedLevel ? levels.find(l => l.id === topic.unitId.split('_')[0])?.level === selectedLevel : true;
    const matchesCategory = selectedCategory ? topic.category === selectedCategory : true;
    const topicTags = getTagsByTopic(topic.id);
    const matchesTags = selectedTags.length > 0
      ? selectedTags.some(tagId => topicTags.some(t => t.id === tagId))
      : true;
    return matchesLevel && matchesCategory && matchesTags;
  });

  const toggleTag = (tagId: string) => {
    setSelectedTags((prev) =>
      prev.includes(tagId) ? prev.filter((id) => id !== tagId) : [...prev, tagId]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.searchSection}>
        <Text style={[styles.title, { color: colors.text }]}>Search</Text>
        <SearchBar value={query} onChangeText={setQuery} placeholder="Search topics..." />
        
        <View style={styles.filterSection}>
          <Text style={[styles.filterTitle, { color: colors.text }]}>Level: <Text style={{ color: colors.textSecondary }}>A1</Text></Text>
          <Text style={[styles.filterTitle, { color: colors.text }]}>Category: <Text style={{ color: colors.textSecondary }}>Grammar</Text></Text>
        </View>
        
        <Text style={[styles.filterTitle, { color: colors.text }]}>Tag: <Text style={{ color: colors.textSecondary }}>articles</Text></Text>
        
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.chipsScroll}
          contentContainerStyle={styles.chipsContainer}
        >
          <FilterChip
            label="Grammar"
            selected={selectedCategory === 'GRAMMAR'}
            onPress={() => setSelectedCategory(selectedCategory === 'GRAMMAR' ? null : 'GRAMMAR')}
            color={colors.iconBlue}
          />
          <FilterChip
            label="Vocabulary"
            selected={selectedCategory === 'VOCABULARY'}
            onPress={() => setSelectedCategory(selectedCategory === 'VOCABULARY' ? null : 'VOCABULARY')}
            color={colors.iconGreen}
          />
          {allTags.slice(0, 5).map((tag, index) => {
            const chipColors = [
              colors.iconYellow,
              colors.iconOrange,
              colors.iconPink,
              colors.iconPurple,
              colors.iconCyan,
            ];
            return (
              <FilterChip
                key={tag.id}
                label={tag.name}
                selected={selectedTags.includes(tag.id)}
                onPress={() => toggleTag(tag.id)}
                color={chipColors[index % chipColors.length]}
              />
            );
          })}
        </ScrollView>
      </View>

      {query.trim() === '' ? (
        <EmptyState icon="search-outline" message="Enter a search query to find topics" />
      ) : filteredResults.length === 0 ? (
        <EmptyState icon="alert-circle-outline" message="No results found" />
      ) : (
        <FlatList
          data={filteredResults}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const tags = getTagsByTopic(item.id);
            const state = getUserTopicState(item.id);
            return (
              <TopicItem
                topic={item}
                tags={tags}
                state={state}
                onPress={() => navigation.navigate('TopicReader', { topicId: item.id })}
                onToggleFavorite={() => {}}
              />
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchSection: {
    paddingTop: theme.spacing.lg,
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
  },
  title: {
    ...theme.typography.h1,
    marginBottom: theme.spacing.md,
  },
  filterSection: {
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  filterTitle: {
    ...theme.typography.body,
    marginBottom: theme.spacing.xs,
  },
  chipsScroll: {
    marginTop: theme.spacing.sm,
  },
  chipsContainer: {
    paddingRight: theme.spacing.md,
  },
  list: {
    padding: theme.spacing.md,
  },
});