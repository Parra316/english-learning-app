// File: src/components/TopicItem.tsx
import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet, useColorScheme } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Topic, Tag, UserTopicState } from '../models/types';
import { theme } from '../theme';
import { getReadStateColor } from '../utils/formatting';

interface Props {
  topic: Topic;
  tags: Tag[];
  state: UserTopicState;
  onPress: () => void;
  onToggleFavorite: () => void;
}

export default function TopicItem({ topic, tags, state, onPress, onToggleFavorite }: Props) {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? theme.colors.dark : theme.colors.light;

  return (
    <TouchableOpacity
      style={[styles.item, { backgroundColor: colors.surface }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
            {topic.title}
          </Text>
        </View>
        <TouchableOpacity onPress={onToggleFavorite} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons
            name={state.isFavorite ? 'heart' : 'heart-outline'}
            size={24}
            color={state.isFavorite ? colors.error : colors.textSecondary}
          />
        </TouchableOpacity>
      </View>
      
      <Text style={[styles.summary, { color: colors.textSecondary }]} numberOfLines={2}>
        {topic.summary}
      </Text>
      
      {state.progressPct > 0 && (
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
            <View 
              style={[
                styles.progressFill, 
                { 
                  width: `${state.progressPct}%`, 
                  backgroundColor: getReadStateColor(state.readState) 
                }
              ]} 
            />
          </View>
        </View>
      )}
      
      <View style={styles.footer}>
        <View style={styles.tagsContainer}>
          {tags.slice(0, 3).map((tag) => (
            <View 
              key={tag.id} 
              style={[
                styles.tag, 
                { backgroundColor: colors.border }
              ]}
            >
              <Text style={[styles.tagText, { color: colors.textSecondary }]}>
                {tag.name}
              </Text>
            </View>
          ))}
        </View>
        
        <View style={[styles.statusBadge, { backgroundColor: getReadStateColor(state.readState) }]}>
          <Text style={styles.statusText}>
            {state.readState === 'IN_PROGRESS' ? 'In progress' : 
             state.readState === 'COMPLETED' ? 'Completed' : 'Not started'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  headerLeft: {
    flex: 1,
    marginRight: theme.spacing.sm,
  },
  title: {
    ...theme.typography.h3,
  },
  summary: {
    ...theme.typography.caption,
    marginBottom: theme.spacing.md,
    lineHeight: 20,
  },
  progressContainer: {
    marginBottom: theme.spacing.md,
  },
  progressBar: {
    height: 4,
    borderRadius: theme.borderRadius.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: theme.borderRadius.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    flex: 1,
    marginRight: theme.spacing.sm,
  },
  tag: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.round,
    marginRight: theme.spacing.xs,
    marginBottom: theme.spacing.xs,
  },
  tagText: {
    ...theme.typography.small,
    fontSize: 11,
  },
  statusBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.round,
  },
  statusText: {
    ...theme.typography.small,
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});