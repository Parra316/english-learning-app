// File: src/components/FilterChip.tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, useColorScheme } from 'react-native';
import { theme } from '../theme';

interface Props {
  label: string;
  selected: boolean;
  onPress: () => void;
  color?: string;
}

export default function FilterChip({ label, selected, onPress, color }: Props) {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? theme.colors.dark : theme.colors.light;
  const chipColor = color || colors.primary;

  return (
    <TouchableOpacity
      style={[
        styles.chip,
        {
          backgroundColor: selected ? chipColor : colors.surface,
          borderColor: selected ? chipColor : colors.border,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.label, { color: selected ? '#FFFFFF' : colors.text }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.round,
    borderWidth: 1,
    marginRight: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  label: {
    ...theme.typography.caption,
    fontWeight: '600',
  },
});