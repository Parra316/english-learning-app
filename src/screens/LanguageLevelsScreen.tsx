// File: src/screens/LanguageLevelsScreen.tsx
import React, { useLayoutEffect } from 'react';
import { View, StyleSheet, useColorScheme, Text, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { getLevelsByLanguage, getLanguageById, getDailyProgress } from '../data/repository';
import SkillTree from '../components/SkillTree';
import { theme } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'LanguageLevels'>;

export default function LanguageLevelsScreen({ route, navigation }: Props) {
  const { languageId } = route.params;
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? theme.colors.dark : theme.colors.light;
  const levels = getLevelsByLanguage(languageId);
  const language = getLanguageById(languageId);
  const weekProgress = getDailyProgress().slice(-7);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: `Tu Progreso (CEFR ${levels[0]?.level}-${levels[levels.length - 1]?.level})`,
      headerTitleStyle: {
        fontSize: 16,
      },
    });
  }, [navigation, levels]);

  // Calcular racha semanal
  const calculateStreak = () => {
    let streak = 0;
    for (let i = weekProgress.length - 1; i >= 0; i--) {
      if (weekProgress[i].completed) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  };

  const streak = calculateStreak();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header con chips de filtro */}
      <View style={styles.header}>
        <View style={styles.chips}>
          <View style={[styles.chip, { backgroundColor: colors.primary }]}>
            <Text style={styles.chipText}>CEFR A1–C2</Text>
          </View>
          <View style={[styles.chip, { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border }]}>
            <Text style={[styles.chipTextInactive, { color: colors.text }]}>JLPT N5–N1</Text>
          </View>
        </View>
      </View>

      {/* Árbol de habilidades */}
      <SkillTree
        levels={levels}
        onLevelPress={(levelId) => navigation.navigate('Units', { levelId })}
      />

      {/* Progreso semanal */}
      <View style={[styles.weeklyProgress, { backgroundColor: colors.surface }]}>
        <Text style={[styles.weeklyTitle, { color: colors.text }]}>
          Racha semanal: {streak}/7 días
        </Text>
        <View style={styles.daysContainer}>
          {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((day, index) => {
            const dayProgress = weekProgress[index];
            const completed = dayProgress?.completed || false;
            return (
              <View
                key={index}
                style={[
                  styles.dayBox,
                  {
                    backgroundColor: completed ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text style={[styles.dayText, { color: completed ? '#FFFFFF' : colors.textSecondary }]}>
                  {day}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  chips: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  chip: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.round,
  },
  chipText: {
    ...theme.typography.caption,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  chipTextInactive: {
    ...theme.typography.caption,
    fontWeight: '600',
  },
  weeklyProgress: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: theme.spacing.lg,
    borderTopLeftRadius: theme.borderRadius.xl,
    borderTopRightRadius: theme.borderRadius.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  weeklyTitle: {
    ...theme.typography.body,
    fontWeight: '600',
    marginBottom: theme.spacing.md,
  },
  daysContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayBox: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayText: {
    ...theme.typography.caption,
    fontWeight: '600',
  },
});
