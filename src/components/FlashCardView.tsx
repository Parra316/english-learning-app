// File: src/components/FlashCardView.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useColorScheme, Animated } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { FlashCard } from '../models/types';
import { theme } from '../theme';

interface Props {
  card: FlashCard;
  cardNumber: number;
  totalCards: number;
  onDifficulty: (difficulty: 'EASY' | 'GOOD' | 'HARD') => void;
  onNext: () => void;
  onPrevious: () => void;
  nextReview: string;
  remainingCards: number;
}

export default function FlashCardView({
  card,
  cardNumber,
  totalCards,
  onDifficulty,
  onNext,
  onPrevious,
  nextReview,
  remainingCards,
}: Props) {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? theme.colors.dark : theme.colors.light;
  const [isFlipped, setIsFlipped] = useState(false);
  const [flipAnim] = useState(new Animated.Value(0));

  const handleFlip = () => {
    Animated.spring(flipAnim, {
      toValue: isFlipped ? 0 : 180,
      useNativeDriver: true,
      tension: 10,
      friction: 8,
    }).start();
    setIsFlipped(!isFlipped);
  };

  const frontInterpolate = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const handleDifficulty = (difficulty: 'EASY' | 'GOOD' | 'HARD') => {
    onDifficulty(difficulty);
    setIsFlipped(false);
    flipAnim.setValue(0);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.cardCounter, { color: colors.text }]}>
          Tarjeta {cardNumber}/{totalCards}
        </Text>
      </View>

      {/* Flashcard */}
      <View style={styles.cardContainer}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={handleFlip}
          style={styles.cardTouchable}
        >
          <Animated.View
            style={[
              styles.card,
              { backgroundColor: colors.surface },
              {
                transform: [{ rotateY: frontInterpolate }],
                opacity: isFlipped ? 0 : 1,
              },
            ]}
          >
            <View style={styles.cardContent}>
              <Text style={[styles.mainText, { color: colors.text }]}>
                {card.front}
              </Text>
              {card.example && (
                <Text style={[styles.exampleText, { color: colors.textSecondary }]}>
                  {card.example}
                </Text>
              )}
            </View>
            {card.audioUrl && (
              <TouchableOpacity style={styles.audioButton}>
                <Ionicons name="volume-high" size={32} color={colors.primary} />
              </TouchableOpacity>
            )}
          </Animated.View>

          <Animated.View
            style={[
              styles.card,
              styles.cardBack,
              { backgroundColor: colors.surface },
              {
                transform: [{ rotateY: backInterpolate }],
                opacity: isFlipped ? 1 : 0,
              },
            ]}
          >
            <View style={styles.cardContent}>
              <Text style={[styles.translationLabel, { color: colors.textSecondary }]}>
                Traducción al Inglés
              </Text>
              <Text style={[styles.mainText, { color: colors.text }]}>
                {card.back}
              </Text>
            </View>
            <TouchableOpacity style={styles.refreshButton} onPress={handleFlip}>
              <Ionicons name="refresh" size={24} color={colors.textSecondary} />
            </TouchableOpacity>
          </Animated.View>
        </TouchableOpacity>

        {/* Navigation arrows */}
        <View style={styles.navigation}>
          <TouchableOpacity
            onPress={onPrevious}
            disabled={cardNumber === 1}
            style={[styles.navButton, cardNumber === 1 && styles.navButtonDisabled]}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color={cardNumber === 1 ? colors.border : colors.text}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onNext}
            disabled={cardNumber === totalCards}
            style={[styles.navButton, cardNumber === totalCards && styles.navButtonDisabled]}
          >
            <Ionicons
              name="arrow-forward"
              size={24}
              color={cardNumber === totalCards ? colors.border : colors.text}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Next review info */}
      <View style={styles.reviewInfo}>
        <Text style={[styles.reviewLabel, { color: colors.textSecondary }]}>
          Próximo repaso en:
        </Text>
        <Text style={[styles.reviewTime, { color: colors.text }]}>
          {nextReview}
        </Text>
        <Text style={[styles.remainingCards, { color: colors.textSecondary }]}>
          Tarjetas restantes: {remainingCards}/{totalCards}
        </Text>
        <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${((totalCards - remainingCards) / totalCards) * 100}%`,
                backgroundColor: colors.primary,
              },
            ]}
          />
        </View>
      </View>

      {/* Difficulty buttons */}
      {isFlipped && (
        <View style={styles.difficultyButtons}>
          <TouchableOpacity
            style={[styles.difficultyButton, { backgroundColor: colors.success }]}
            onPress={() => handleDifficulty('EASY')}
          >
            <Ionicons name="thumbs-up" size={24} color="#FFFFFF" />
            <Text style={styles.difficultyText}>Fácil</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.difficultyButton, { backgroundColor: colors.primary }]}
            onPress={() => handleDifficulty('GOOD')}
          >
            <Ionicons name="checkmark" size={24} color="#FFFFFF" />
            <Text style={styles.difficultyText}>Bien</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.difficultyButton, { backgroundColor: colors.error }]}
            onPress={() => handleDifficulty('HARD')}
          >
            <Ionicons name="thumbs-down" size={24} color="#FFFFFF" />
            <Text style={styles.difficultyText}>Difícil</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  cardCounter: {
    ...theme.typography.h3,
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTouchable: {
    width: '100%',
    height: 400,
  },
  card: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 5,
    backfaceVisibility: 'hidden',
  },
  cardBack: {
    transform: [{ rotateY: '180deg' }],
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainText: {
    ...theme.typography.h1,
    fontSize: 32,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
  },
  exampleText: {
    ...theme.typography.body,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  translationLabel: {
    ...theme.typography.caption,
    marginBottom: theme.spacing.sm,
  },
  audioButton: {
    position: 'absolute',
    top: theme.spacing.lg,
    right: theme.spacing.lg,
  },
  refreshButton: {
    position: 'absolute',
    bottom: theme.spacing.lg,
    right: theme.spacing.lg,
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: theme.spacing.xl,
  },
  navButton: {
    padding: theme.spacing.md,
  },
  navButtonDisabled: {
    opacity: 0.3,
  },
  reviewInfo: {
    alignItems: 'center',
    marginTop: theme.spacing.xl,
    marginBottom: theme.spacing.lg,
  },
  reviewLabel: {
    ...theme.typography.caption,
    marginBottom: theme.spacing.xs,
  },
  reviewTime: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.sm,
  },
  remainingCards: {
    ...theme.typography.caption,
    marginBottom: theme.spacing.sm,
  },
  progressBar: {
    width: '100%',
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
  },
  difficultyButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  difficultyButton: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    gap: theme.spacing.xs,
  },
  difficultyText: {
    ...theme.typography.caption,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
