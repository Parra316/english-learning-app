// File: src/components/LanguageCard.tsx
import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet, useColorScheme } from 'react-native';
import { Language, UserLanguageProgress } from '../models/types';
import { theme } from '../theme';

interface Props {
  language: Language;
  progress: UserLanguageProgress;
  onPress: () => void;
}

export default function LanguageCard({ language, progress, onPress }: Props) {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? theme.colors.dark : theme.colors.light;

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.surface }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <View style={styles.flagContainer}>
          <Text style={styles.flag}>{language.flag}</Text>
        </View>
        <Text style={[styles.languageName, { color: colors.text }]}>
          {language.name}
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.infoRow}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>
            Nivel actual:
          </Text>
          <Text style={[styles.value, { color: colors.text }]}>
            {progress.currentLevel} ({progress.currentLevel === 'A1' ? 'Principiante' : 
              progress.currentLevel === 'A2' ? 'Elemental' :
              progress.currentLevel === 'B1' ? 'Intermedio' :
              progress.currentLevel === 'B2' ? 'Intermedio Alto' :
              progress.currentLevel === 'C1' ? 'Avanzado' : 'Maestría'})
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>
            Racha:
          </Text>
          <Text style={[styles.value, { color: colors.text }]}>
            {progress.streakDays} días
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>
            Minutos hoy:
          </Text>
          <Text style={[styles.value, { color: colors.text }]}>
            {progress.todayMinutes} min
          </Text>
        </View>
      </View>

      <View style={styles.progressSection}>
        <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${progress.progressPercentage}%`,
                backgroundColor: language.color,
              },
            ]}
          />
        </View>
        <Text style={[styles.progressText, { color: colors.textSecondary }]}>
          {progress.progressPercentage}%
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  flagContainer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.sm,
  },
  flag: {
    fontSize: 32,
  },
  languageName: {
    ...theme.typography.h2,
  },
  content: {
    marginBottom: theme.spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xs,
  },
  label: {
    ...theme.typography.body,
  },
  value: {
    ...theme.typography.body,
    fontWeight: '600',
  },
  progressSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    flex: 1,
    height: 8,
    borderRadius: theme.borderRadius.sm,
    overflow: 'hidden',
    marginRight: theme.spacing.sm,
  },
  progressFill: {
    height: '100%',
    borderRadius: theme.borderRadius.sm,
  },
  progressText: {
    ...theme.typography.body,
    fontWeight: '600',
    minWidth: 45,
  },
});
