// File: src/screens/TopicReaderScreen.tsx
import React, { useLayoutEffect } from 'react';
import { View, ScrollView, Text, TouchableOpacity, StyleSheet, useColorScheme } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';
import { RootStackParamList } from '../navigation/types';
import { getTopicById, getTopicVersion, getUserTopicState, toggleFavorite, markAsRead } from '../data/repository';
import TOC from '../components/TOC';
import ExampleBlock from '../components/ExampleBlock';
import NoteBlock from '../components/NoteBlock';
import { theme } from '../theme';
import { formatDate } from '../utils/formatting';

type Props = NativeStackScreenProps<RootStackParamList, 'TopicReader'>;

export default function TopicReaderScreen({ route, navigation }: Props) {
  const { topicId } = route.params;
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? theme.colors.dark : theme.colors.light;
  const topic = getTopicById(topicId);
  const version = getTopicVersion(topicId);
  const state = getUserTopicState(topicId);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: topic?.title || 'Topic',
      headerRight: () => (
        <View style={styles.headerButtons}>
          <TouchableOpacity onPress={() => toggleFavorite(topicId)} style={styles.headerButton}>
            <Ionicons
              name={state.isFavorite ? 'heart' : 'heart-outline'}
              size={24}
              color={state.isFavorite ? colors.error : colors.text}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => markAsRead(topicId)} style={styles.headerButton}>
            <Ionicons name="checkmark-circle-outline" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation, topic, state.isFavorite, topicId, colors]);

  if (!topic || !version) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.text }]}>Topic not found</Text>
      </View>
    );
  }

  const sections = parseContent(version.contentMd);
  const tocItems = sections.map((section, index) => ({
    title: section.title,
    anchor: `section-${index}`,
  }));

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <View style={styles.meta}>
          <Text style={[styles.versionText, { color: colors.textSecondary }]}>
            v{version.versionNumber} • Published {formatDate(version.publishedAt)}
          </Text>
          {state.progressPct > 0 && (
            <View style={styles.progressContainer}>
              <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
                <View style={[styles.progressFill, { width: `${state.progressPct}%`, backgroundColor: colors.success }]} />
              </View>
              <Text style={[styles.progressText, { color: colors.textSecondary }]}>{state.progressPct}%</Text>
            </View>
          )}
        </View>

        <TOC items={tocItems} onItemPress={(anchor) => {}} />

        {sections.map((section, index) => (
          <View key={index} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>{section.title}</Text>
            {section.content.map((block, blockIndex) => {
              if (block.type === 'text') {
                return <Text key={blockIndex} style={[styles.text, { color: colors.text }]}>{block.content}</Text>;
              }
              if (block.type === 'example') {
                return <ExampleBlock key={blockIndex} example={block.content} />;
              }
              if (block.type === 'note') {
                return <NoteBlock key={blockIndex} note={block.content} type="warning" />;
              }
              return null;
            })}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

interface Section {
  title: string;
  content: Array<{ type: string; content: string }>;
}

function parseContent(markdown: string): Section[] {
  const lines = markdown.split('\n');
  const sections: Section[] = [];
  let currentSection: Section | null = null;

  lines.forEach((line) => {
    if (line.startsWith('## ')) {
      if (currentSection) sections.push(currentSection);
      currentSection = { title: line.replace('## ', ''), content: [] };
    } else if (line.startsWith('- ') && currentSection) {
      currentSection.content.push({ type: 'example', content: line.replace('- ', '') });
    } else if (line.trim() && currentSection) {
      if (line.includes('mistake') || line.includes('Common')) {
        currentSection.content.push({ type: 'note', content: line });
      } else {
        currentSection.content.push({ type: 'text', content: line });
      }
    }
  });

  if (currentSection) sections.push(currentSection);
  return sections;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: theme.spacing.lg,
  },
  meta: {
    marginBottom: theme.spacing.md,
  },
  versionText: {
    ...theme.typography.caption,
    marginBottom: theme.spacing.sm,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  progressBar: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
  },
  progressText: {
    ...theme.typography.small,
    minWidth: 40,
  },
  section: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    ...theme.typography.h2,
    marginBottom: theme.spacing.md,
  },
  text: {
    ...theme.typography.body,
    marginBottom: theme.spacing.sm,
    lineHeight: 26,
  },
  errorText: {
    ...theme.typography.body,
    textAlign: 'center',
    marginTop: theme.spacing.xl,
  },
  headerButtons: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  headerButton: {
    padding: theme.spacing.xs,
  },
});