// File: src/screens/ReviewScreen.tsx
import React, { useState } from 'react';
import { View, StyleSheet, useColorScheme, Text, TouchableOpacity } from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';
import { getFlashCards } from '../data/repository';
import FlashCardView from '../components/FlashCardView';
import { theme } from '../theme';
import Ionicons from '@expo/vector-icons/Ionicons';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Review'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function ReviewScreen({ navigation }: Props) {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? theme.colors.dark : theme.colors.light;
  const allCards = getFlashCards();
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [reviewedCards, setReviewedCards] = useState<string[]>([]);

  const currentCard = allCards[currentCardIndex];
  const remainingCards = allCards.length - reviewedCards.length;

  const handleDifficulty = (difficulty: 'EASY' | 'GOOD' | 'HARD') => {
    // Marcar tarjeta como revisada
    if (currentCard && !reviewedCards.includes(currentCard.id)) {
      setReviewedCards([...reviewedCards, currentCard.id]);
    }

    // Avanzar a la siguiente tarjeta
    if (currentCardIndex < allCards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
    }
  };

  const handleNext = () => {
    if (currentCardIndex < allCards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
    }
  };

  const calculateNextReview = () => {
    // Simulación simple del próximo repaso
    return '1d 5h 20m';
  };

  if (!currentCard) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.emptyState}>
          <Ionicons name="checkmark-circle" size={64} color={colors.success} />
          <Text style={[styles.emptyTitle, { color: colors.text }]}>
            ¡Felicidades!
          </Text>
          <Text style={[styles.emptyMessage, { color: colors.textSecondary }]}>
            Has completado todas tus tarjetas por hoy
          </Text>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.primary }]}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.buttonText}>Volver al inicio</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={28} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>
          Repaso Activo (SRS)
        </Text>
        <View style={{ width: 28 }} />
      </View>

      <FlashCardView
        card={currentCard}
        cardNumber={currentCardIndex + 1}
        totalCards={allCards.length}
        onDifficulty={handleDifficulty}
        onNext={handleNext}
        onPrevious={handlePrevious}
        nextReview={calculateNextReview()}
        remainingCards={remainingCards}
      />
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
    ...theme.typography.h3,
    fontWeight: '700',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  emptyTitle: {
    ...theme.typography.h1,
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.sm,
  },
  emptyMessage: {
    ...theme.typography.body,
    textAlign: 'center',
    marginBottom: theme.spacing.xl,
  },
  button: {
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
  },
  buttonText: {
    ...theme.typography.body,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
