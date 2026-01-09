// File: src/screens/UnitsScreen.tsx
import React, { useLayoutEffect } from 'react';
import { View, FlatList, StyleSheet, useColorScheme } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { getUnitsByLevel, getLevelById } from '../data/repository';
import UnitItem from '../components/UnitItem';
import EmptyState from '../components/EmptyState';
import { theme } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Units'>;

export default function UnitsScreen({ route, navigation }: Props) {
  const { levelId } = route.params;
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? theme.colors.dark : theme.colors.light;
  const units = getUnitsByLevel(levelId);
  const level = getLevelById(levelId);

  useLayoutEffect(() => {
    navigation.setOptions({ 
      title: level?.level || 'Units',
      headerLargeTitle: true,
    });
  }, [navigation, level]);

  // Simular progreso para algunos units (puedes reemplazar esto con datos reales)
  const getProgress = (unitId: string) => {
    const mockProgress: { [key: string]: number } = {
      'unit_1': 60,
      'unit_2': 30,
    };
    return mockProgress[unitId] || 0;
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {units.length === 0 ? (
        <EmptyState icon="book-outline" message="No units available" />
      ) : (
        <FlatList
          data={units}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <UnitItem
              unit={item}
              progress={getProgress(item.id)}
              onPress={() => navigation.navigate('Topics', { levelId, unitId: item.id })}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    padding: theme.spacing.md,
  },
});