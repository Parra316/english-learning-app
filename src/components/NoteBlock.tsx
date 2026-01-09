// File: src/components/NoteBlock.tsx
import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { theme } from '../theme';

interface Props {
  note: string;
  type?: 'info' | 'warning';
}

export default function NoteBlock({ note, type = 'info' }: Props) {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? theme.colors.dark : theme.colors.light;
  const bgColor = type === 'warning' ? colors.warning + '20' : colors.info + '20';
  const iconColor = type === 'warning' ? colors.warning : colors.info;

  return (
    <View style={[styles.container, { backgroundColor: bgColor, borderColor: iconColor }]}>
      <Ionicons name={type === 'warning' ? 'warning' : 'information-circle'} size={24} color={iconColor} />
      <Text style={[styles.text, { color: colors.text }]}>{note}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    marginVertical: theme.spacing.sm,
    gap: theme.spacing.sm,
  },
  text: {
    ...theme.typography.body,
    flex: 1,
  },
});