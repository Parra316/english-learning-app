// File: src/components/UnitItem.tsx
import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet, useColorScheme } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Unit } from '../models/types';
import { theme } from '../theme';

interface Props {
  unit: Unit;
  onPress: () => void;
  progress?: number;
}

const getUnitIcon = (index: number): keyof typeof Ionicons.glyphMap => {
  const icons: (keyof typeof Ionicons.glyphMap)[] = [
    'book-outline',
    'person-outline',
    'time-outline',
    'chatbubble-outline',
    'globe-outline',
    'heart-outline',
  ];
  return icons[index % icons.length];
};

const getUnitColor = (index: number, isDark: boolean) => {
  const colors = isDark ? theme.colors.dark : theme.colors.light;
  const iconColors = [
    colors.iconBlue,
    colors.iconGreen,
    colors.iconYellow,
    colors.iconOrange,
    colors.iconPink,
    colors.iconPurple,
  ];
  return iconColors[index % iconColors.length];
};

export default function UnitItem({ unit, onPress, progress = 0 }: Props) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const colors = isDark ? theme.colors.dark : theme.colors.light;
  const iconColor = getUnitColor(unit.orderIndex - 1, isDark);

  return (
    <TouchableOpacity
      style={[styles.item, { backgroundColor: colors.surface }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: iconColor }]}>
        <Ionicons 
          name={getUnitIcon(unit.orderIndex - 1)} 
          size={24} 
          color="#FFFFFF" 
        />
      </View>
      
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>{unit.title}</Text>
        <Text style={[styles.description, { color: colors.textSecondary }]}>
          {unit.description}
        </Text>
        {progress > 0 && (
          <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
            <View 
              style={[
                styles.progressFill, 
                { backgroundColor: iconColor, width: `${progress}%` }
              ]} 
            />
          </View>
        )}
      </View>
      
      <Ionicons name="chevron-forward" size={24} color={colors.textSecondary} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: theme.borderRadius.round,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  content: {
    flex: 1,
  },
  title: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.xs,
  },
  description: {
    ...theme.typography.caption,
    marginBottom: theme.spacing.xs,
  },
  progressBar: {
    height: 4,
    borderRadius: theme.borderRadius.sm,
    overflow: 'hidden',
    marginTop: theme.spacing.xs,
  },
  progressFill: {
    height: '100%',
    borderRadius: theme.borderRadius.sm,
  },
});