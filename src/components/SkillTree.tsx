// File: src/components/SkillTree.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useColorScheme, ScrollView } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Level } from '../models/types';
import { theme } from '../theme';

interface Props {
  levels: Level[];
  onLevelPress: (levelId: string) => void;
}

const getLevelColor = (level: string, isDark: boolean) => {
  const colors = isDark ? theme.colors.dark : theme.colors.light;
  switch (level) {
    case 'A1': return colors.levelA1;
    case 'A2': return colors.levelA2;
    case 'B1': return colors.levelB1;
    case 'B2': return colors.levelB2;
    case 'C1': return colors.levelC1;
    case 'C2': return colors.levelC2;
    default: return colors.primary;
  }
};

export default function SkillTree({ levels, onLevelPress }: Props) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const colors = isDark ? theme.colors.dark : theme.colors.light;

  // Organizar niveles en pares para el diseño zigzag
  const levelPairs: (Level | null)[][] = [];
  for (let i = 0; i < levels.length; i += 2) {
    levelPairs.push([levels[i], levels[i + 1] || null]);
  }

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {levelPairs.map((pair, pairIndex) => (
        <View key={pairIndex}>
          {/* Línea conectora superior */}
          {pairIndex > 0 && (
            <View style={[styles.connector, { backgroundColor: colors.border }]} />
          )}
          
          <View style={styles.pairContainer}>
            {/* Primer nivel del par */}
            <View style={styles.levelContainer}>
              <TouchableOpacity
                style={[
                  styles.levelNode,
                  { 
                    backgroundColor: pair[0].isUnlocked 
                      ? getLevelColor(pair[0].level, isDark)
                      : colors.border
                  }
                ]}
                onPress={() => onLevelPress(pair[0].id)}
                disabled={!pair[0].isUnlocked}
                activeOpacity={0.7}
              >
                {pair[0].progress === 100 && (
                  <View style={styles.checkmark}>
                    <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                  </View>
                )}
                <Text style={[styles.levelText, { opacity: pair[0].isUnlocked ? 1 : 0.5 }]}>
                  {pair[0].level}
                </Text>
              </TouchableOpacity>
              {pair[0].progress > 0 && pair[0].progress < 100 && (
                <View style={[styles.progressRing, { borderColor: getLevelColor(pair[0].level, isDark) }]}>
                  <View 
                    style={[
                      styles.progressFill,
                      { 
                        height: `${pair[0].progress}%`,
                        backgroundColor: getLevelColor(pair[0].level, isDark)
                      }
                    ]}
                  />
                </View>
              )}
            </View>

            {/* Línea conectora horizontal */}
            {pair[1] && (
              <View style={[styles.horizontalConnector, { backgroundColor: colors.border }]} />
            )}

            {/* Segundo nivel del par */}
            {pair[1] && (
              <View style={styles.levelContainer}>
                <TouchableOpacity
                  style={[
                    styles.levelNode,
                    { 
                      backgroundColor: pair[1].isUnlocked 
                        ? getLevelColor(pair[1].level, isDark)
                        : colors.border
                    }
                  ]}
                  onPress={() => onLevelPress(pair[1].id)}
                  disabled={!pair[1].isUnlocked}
                  activeOpacity={0.7}
                >
                  {pair[1].progress === 100 && (
                    <View style={styles.checkmark}>
                      <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                    </View>
                  )}
                  <Text style={[styles.levelText, { opacity: pair[1].isUnlocked ? 1 : 0.5 }]}>
                    {pair[1].level}
                  </Text>
                </TouchableOpacity>
                {pair[1].progress > 0 && pair[1].progress < 100 && (
                  <View style={[styles.progressRing, { borderColor: getLevelColor(pair[1].level, isDark) }]}>
                    <View 
                      style={[
                        styles.progressFill,
                        { 
                          height: `${pair[1].progress}%`,
                          backgroundColor: getLevelColor(pair[1].level, isDark)
                        }
                      ]}
                    />
                  </View>
                )}
              </View>
            )}
          </View>
        </View>
      ))}

      {/* Información de sesión recomendada */}
      <View style={[styles.recommendedSession, { backgroundColor: colors.surface }]}>
        <Ionicons name="time-outline" size={20} color={colors.textSecondary} />
        <Text style={[styles.recommendedText, { color: colors.textSecondary }]}>
          Sesión recomendada 15-30 min
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
    paddingBottom: 100,
  },
  pairContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  levelContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelNode: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  levelText: {
    ...theme.typography.h2,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressRing: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  progressFill: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    borderRadius: 45,
  },
  connector: {
    width: 3,
    height: 40,
    alignSelf: 'center',
    marginVertical: theme.spacing.sm,
  },
  horizontalConnector: {
    width: 60,
    height: 3,
    marginHorizontal: theme.spacing.md,
  },
  recommendedSession: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginTop: theme.spacing.xl,
    gap: theme.spacing.sm,
  },
  recommendedText: {
    ...theme.typography.body,
  },
});
