// File: src/components/TableBlock.tsx
import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { theme } from '../theme';

interface Props {
  headers: string[];
  rows: string[][];
}

export default function TableBlock({ headers, rows }: Props) {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? theme.colors.dark : theme.colors.light;

  return (
    <View style={[styles.container, { borderColor: colors.border }]}>
      <View style={[styles.headerRow, { backgroundColor: colors.surface }]}>
        {headers.map((header, index) => (
          <Text key={index} style={[styles.headerCell, { color: colors.text, borderColor: colors.border }]}>
            {header}
          </Text>
        ))}
      </View>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((cell, cellIndex) => (
            <Text key={cellIndex} style={[styles.cell, { color: colors.text, borderColor: colors.border }]}>
              {cell}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: theme.borderRadius.md,
    overflow: 'hidden',
    marginVertical: theme.spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
  },
  headerCell: {
    flex: 1,
    padding: theme.spacing.sm,
    ...theme.typography.body,
    fontWeight: '700',
    borderRightWidth: 1,
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    flex: 1,
    padding: theme.spacing.sm,
    ...theme.typography.body,
    borderRightWidth: 1,
    borderTopWidth: 1,
  },
});