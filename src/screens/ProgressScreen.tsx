// File: src/screens/ProgressScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, useColorScheme, FlatList, TouchableOpacity } from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';
import { getLanguages, getAllUserLanguageProgress } from '../data/repository';
import { theme } from '../theme';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Progress'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function ProgressScreen({ navigation }: Props) {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? theme.colors.dark : theme.colors.light;
  const languages = getLanguages();
  const allProgress = getAllUserLanguageProgress();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Tu Progreso</Text>
      </View>

      <FlatList
        data={languages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const progress = allProgress.find((p) => p.languageId === item.id);
          if (!progress || progress.progressPercentage === 0) return null;

          return (
            <TouchableOpacity
              style={[styles.languageCard, { backgroundColor: colors.surface }]}
              onPress={() => navigation.navigate('LanguageLevels', { languageId: item.id })}
              activeOpacity={0.7}
            >
              <View style={styles.languageHeader}>
                <Text style={styles.flag}>{item.flag}</Text>
                <View style={styles.languageInfo}>
                  <Text style={[styles.languageName, { color: colors.text }]}>
                    {item.name}
                  </Text>
                  <Text style={[styles.level, { color: colors.textSecondary }]}>
                    Nivel: {progress.currentLevel}
                  </Text>
                </View>
              </View>

              <View style={styles.stats}>
                <View style={styles.statItem}>
                  <Text style={[styles.statValue, { color: colors.text }]}>
                    {progress.streakDays}
                  </Text>
                  <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                    Racha (días)
                  </Text>
                </View>

                <View style={styles.statItem}>
                  <Text style={[styles.statValue, { color: colors.text }]}>
                    {progress.todayMinutes}
                  </Text>
                  <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                    Min. hoy
                  </Text>
                </View>

                <View style={styles.statItem}>
                  <Text style={[styles.statValue, { color: colors.text }]}>
                    {Math.floor(progress.totalMinutes / 60)}h
                  </Text>
                  <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                    Total
                  </Text>
                </View>
              </View>

              <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${progress.progressPercentage}%`,
                      backgroundColor: item.color,
                    },
                  ]}
                />
              </View>
              <Text style={[styles.progressText, { color: colors.textSecondary }]}>
                {progress.progressPercentage}% completado
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.md,
  },
  title: {
    ...theme.typography.h1,
    fontSize: 24,
    fontWeight: '700',
  },
  list: {
    padding: theme.spacing.lg,
  },
  languageCard: {
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  languageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  flag: {
    fontSize: 32,
    marginRight: theme.spacing.md,
  },
  languageInfo: {
    flex: 1,
  },
  languageName: {
    ...theme.typography.h2,
    marginBottom: theme.spacing.xs,
  },
  level: {
    ...theme.typography.caption,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: theme.spacing.md,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    ...theme.typography.h2,
    marginBottom: theme.spacing.xs,
  },
  statLabel: {
    ...theme.typography.small,
  },
  progressBar: {
    height: 8,
    borderRadius: theme.borderRadius.sm,
    overflow: 'hidden',
    marginBottom: theme.spacing.xs,
  },
  progressFill: {
    height: '100%',
  },
  progressText: {
    ...theme.typography.caption,
    textAlign: 'right',
  },
});
