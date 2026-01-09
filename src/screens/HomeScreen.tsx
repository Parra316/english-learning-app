// File: src/screens/HomeScreen.tsx
import React from 'react';
import { View, FlatList, StyleSheet, useColorScheme, Text, TouchableOpacity } from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';
import { getLanguages, getAllUserLanguageProgress } from '../data/repository';
import LanguageCard from '../components/LanguageCard';
import { theme } from '../theme';
import Ionicons from '@expo/vector-icons/Ionicons';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function HomeScreen({ navigation }: Props) {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? theme.colors.dark : theme.colors.light;
  const languages = getLanguages();
  const allProgress = getAllUserLanguageProgress();

  const handleLanguagePress = (languageId: string) => {
    navigation.navigate('LanguageLevels', { languageId });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Aprender idiomas</Text>
        <TouchableOpacity style={styles.globeButton}>
          <Ionicons name="globe-outline" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={languages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const progress = allProgress.find((p) => p.languageId === item.id);
          if (!progress) return null;
          return (
            <LanguageCard
              language={item}
              progress={progress}
              onPress={() => handleLanguagePress(item.id)}
            />
          );
        }}
      />

      <TouchableOpacity
        style={[styles.continueButton, { backgroundColor: colors.primary }]}
        onPress={() => {
          // Navigate to the first language with progress
          const firstLang = allProgress.find(p => p.progressPercentage > 0);
          if (firstLang) {
            handleLanguagePress(firstLang.languageId);
          }
        }}
      >
        <Text style={styles.continueButtonText}>Continuar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.md,
  },
  title: {
    ...theme.typography.h1,
    fontSize: 24,
    fontWeight: '700',
  },
  globeButton: {
    padding: theme.spacing.sm,
  },
  list: {
    padding: theme.spacing.lg,
    paddingBottom: 100,
  },
  continueButton: {
    position: 'absolute',
    bottom: 80,
    left: theme.spacing.lg,
    right: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  continueButtonText: {
    ...theme.typography.h3,
    color: '#FFFFFF',
    fontWeight: '700',
  },
});