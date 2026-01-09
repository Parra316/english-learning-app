import React, { useState, useLayoutEffect } from 'react';
import { View, FlatList, StyleSheet, useColorScheme } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { getTopicsByUnit, getTagsByTopic, getUserTopicState, toggleFavorite, getUnitById } from '../data/repository';
import { TopicCategory } from '../models/types';
import TopicItem from '../components/TopicItem';
import SearchBar from '../components/SearchBar';
import FilterChip from '../components/FilterChip';
import EmptyState from '../components/EmptyState';
import { theme } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Topics'>;

export default function TopicsScreen({ route, navigation }: Props) {
  const { levelId, unitId } = route.params;
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? theme.colors.dark : theme.colors.light;
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TopicCategory | null>(null);
  const allTopics = getTopicsByUnit(unitId);
  const unit = getUnitById(unitId);

  useLayoutEffect(() => {
    navigation.setOptions({ title: unit?.title || 'Topics' });
  }, [navigation, unit]);

  const filteredTopics = allTopics.filter((topic) => {
    const matchesSearch = searchQuery
      ? topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        topic.summary.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    const matchesCategory = selectedCategory ? topic.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.filters}>
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} placeholder="Search topics..." />
        <View style={styles.categoryFilters}>
          <FilterChip
            label="Grammar"
            selected={selectedCategory === 'GRAMMAR'}
            onPress={() => setSelectedCategory(selectedCategory === 'GRAMMAR' ? null : 'GRAMMAR')}
          />
          <FilterChip
            label="Vocabulary"
            selected={selectedCategory === 'VOCABULARY'}
            onPress={() => setSelectedCategory(selectedCategory === 'VOCABULARY' ? null : 'VOCABULARY')}
          />
        </View>
      </View>
      {filteredTopics.length === 0 ? (
        <EmptyState icon="document-text-outline" message="No topics found" />
      ) : (
        <FlatList
          data={filteredTopics}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => {
            const tags = getTagsByTopic(item.id);
            const state = getUserTopicState(item.id);
            return (
              <TopicItem
                topic={item}
                tags={tags}
                state={state}
                onPress={() => navigation.navigate('TopicReader', { topicId: item.id })}
                onToggleFavorite={() => toggleFavorite(item.id)}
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
  filters: {
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  categoryFilters: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  list: {
    padding: theme.spacing.md,
  },
});