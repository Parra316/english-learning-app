// File: src/components/TOC.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { theme } from '../theme';

interface TOCItem {
  title: string;
  anchor: string;
}

interface Props {
  items: TOCItem[];
  onItemPress: (anchor: string) => void;
}

export default function TOC({ items, onItemPress }: Props) {
  const [expanded, setExpanded] = useState(false);
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? theme.colors.dark : theme.colors.light;

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <TouchableOpacity style={styles.header} onPress={() => setExpanded(!expanded)}>
        <Text style={[styles.headerText, { color: colors.text }]}>Table of Contents</Text>
        <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={24} color={colors.textSecondary} />
      </TouchableOpacity>
      {expanded && (
        <View style={styles.itemsContainer}>
          {items.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.item}
              onPress={() => onItemPress(item.anchor)}
            >
              <Text style={[styles.itemText, { color: colors.primary }]}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    marginVertical: theme.spacing.md,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.md,
  },
  headerText: {
    ...theme.typography.h3,
  },
  itemsContainer: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.md,
  },
  item: {
    paddingVertical: theme.spacing.sm,
  },
  itemText: {
    ...theme.typography.body,
  },
});