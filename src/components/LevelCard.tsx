// File: src/components/LevelCard.tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, useColorScheme, View } from 'react-native';
import { Level } from '../models/types';
import { theme } from '../theme';
import Ionicons from '@expo/vector-icons/Ionicons';

interface Props {
  level: Level;
  onPress: () => void;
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
    default: return colors.surface;
  }
};

const getLevelIcon = (level: string): keyof typeof Ionicons.glyphMap => {
  switch (level) {
    case 'A1': return 'chatbox-outline';
    case 'A2': return 'document-text-outline';
    case 'B1': return 'star-outline';
    case 'B2': return 'mail-outline';
    case 'C1': return 'pencil-outline';
    case 'C2': return 'ribbon-outline';
    default: return 'book-outline';
  }
};

const getIconColor = (level: string, isDark: boolean) => {
  const colors = isDark ? theme.colors.dark : theme.colors.light;
  switch (level) {
    case 'A1': return colors.iconBlue;
    case 'A2': return colors.iconGreen;
    case 'B1': return colors.iconYellow;
    case 'B2': return colors.iconOrange;
    case 'C1': return colors.iconPink;
    case 'C2': return colors.iconPurple;
    default: return colors.primary;
  }
};

export default function LevelCard({ level, onPress }: Props) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const colors = isDark ? theme.colors.dark : theme.colors.light;
  const bgColor = getLevelColor(level.level, isDark);
  const iconColor = getIconColor(level.level, isDark);

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: bgColor }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: iconColor }]}>
        <Ionicons name={getLevelIcon(level.level)} size={32} color="#FFFFFF" />
      </View>
      
      <View style={styles.content}>
        <Text style={[styles.level, { color: isDark ? colors.text : colors.text }]}>
          {level.level}
        </Text>
        <Text style={[styles.name, { color: isDark ? colors.text : colors.text }]}>
          {level.name}
        </Text>
      </View>
      
      <View style={styles.footer}>
        <Text style={[styles.button, { color: iconColor }]}>
          View Units
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: theme.spacing.sm,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    minHeight: 180,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: theme.borderRadius.round,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  content: {
    flex: 1,
  },
  level: {
    ...theme.typography.h1,
    marginBottom: theme.spacing.xs,
  },
  name: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.xs,
  },
  footer: {
    marginTop: theme.spacing.sm,
  },
  button: {
    ...theme.typography.caption,
    fontWeight: '600',
  },
});