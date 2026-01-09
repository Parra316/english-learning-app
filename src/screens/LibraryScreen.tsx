// File: src/screens/LibraryScreen.tsx
import React, { useState } from 'react';
import { View, FlatList, TouchableOpacity, Text, StyleSheet, useColorScheme, ScrollView } from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';
import { getLevels, getUnitsByLevel, getTopicsByUnit, getTagsByTopic, getUserTopicState } from '../data/repository';
import TopicItem from '../components/TopicItem';
import EmptyState from '../components/EmptyState';
import { theme } from '../theme';
import Ionicons from '@expo/vector-icons/Ionicons';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Library'>,
  NativeStackScreenProps<RootStackParamList>
>;

type ContentTab = 'recientes' | 'completados' | 'porRevisar';

export default function LibraryScreen({ navigation }: Props) {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? theme.colors.dark : theme.colors.light;
  const [activeTab, setActiveTab] = useState<ContentTab>('recientes');
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<'GRAMMAR' | 'VOCABULARY' | null>(null);

  const levels = getLevels();
  
  // Obtener todos los tópicos
  const allTopics = levels.flatMap(level => 
    getUnitsByLevel(level.id).flatMap(unit =>
      getTopicsByUnit(unit.id)
    )
  );

  // Filtrar por estado
  const getFilteredTopics = () => {
    let filtered = allTopics;

    switch (activeTab) {
      case 'recientes':
        filtered = filtered.slice(0, 5); // Últimos 5
        break;
      case 'completados':
        filtered = filtered.filter(topic => {
          const state = getUserTopicState(topic.id);
          return state.readState === 'COMPLETED';
        });
        break;
      case 'porRevisar':
        filtered = filtered.filter(topic => {
          const state = getUserTopicState(topic.id);
          return state.readState === 'IN_PROGRESS';
        });
        break;
    }

    // Filtrar por categoría
    if (selectedCategory) {
      filtered = filtered.filter(topic => topic.category === selectedCategory);
    }

    return filtered;
  };

  const filteredTopics = getFilteredTopics();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="search" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>
          Biblioteca de Contenido
        </Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Breadcrumb */}
      <View style={styles.breadcrumb}>
        <Text style={[styles.breadcrumbText, { color: colors.textSecondary }]}>
          Inicio {'>'} Nivel B1 {'>'} Unidad 3: Rutinas Diarias {'>'} Tema: Presente Simple
        </Text>
      </View>

      {/* Category tabs */}
      <View style={styles.tabsContainer}>
        <View style={[styles.tabs, { backgroundColor: colors.surface }]}>
          <TouchableOpacity
            style={[
              styles.tab,
              selectedCategory === 'GRAMMAR' && [styles.activeTab, { backgroundColor: colors.primary }]
            ]}
            onPress={() => setSelectedCategory(selectedCategory === 'GRAMMAR' ? null : 'GRAMMAR')}
            activeOpacity={0.7}
          >
            <Text 
              style={[
                styles.tabText, 
                { color: selectedCategory === 'GRAMMAR' ? '#FFFFFF' : colors.text }
              ]}
            >
              Gramática
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.tab,
              selectedCategory === 'VOCABULARY' && [styles.activeTab, { backgroundColor: colors.primary }]
            ]}
            onPress={() => setSelectedCategory(selectedCategory === 'VOCABULARY' ? null : 'VOCABULARY')}
            activeOpacity={0.7}
          >
            <Text 
              style={[
                styles.tabText, 
                { color: selectedCategory === 'VOCABULARY' ? '#FFFFFF' : colors.text }
              ]}
            >
              Vocabulario
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content status tabs */}
      <View style={styles.statusTabs}>
        <TouchableOpacity
          style={styles.statusTab}
          onPress={() => setActiveTab('recientes')}
        >
          <Ionicons 
            name="time" 
            size={20} 
            color={activeTab === 'recientes' ? colors.primary : colors.textSecondary} 
          />
          <Text 
            style={[
              styles.statusTabText, 
              { color: activeTab === 'recientes' ? colors.primary : colors.textSecondary }
            ]}
          >
            Recientes
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.statusTab}
          onPress={() => setActiveTab('completados')}
        >
          <Ionicons 
            name="checkmark-circle" 
            size={20} 
            color={activeTab === 'completados' ? colors.primary : colors.textSecondary} 
          />
          <Text 
            style={[
              styles.statusTabText, 
              { color: activeTab === 'completados' ? colors.primary : colors.textSecondary }
            ]}
          >
            Completados
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.statusTab}
          onPress={() => setActiveTab('porRevisar')}
        >
          <Ionicons 
            name="list" 
            size={20} 
            color={activeTab === 'porRevisar' ? colors.primary : colors.textSecondary} 
          />
          <Text 
            style={[
              styles.statusTabText, 
              { color: activeTab === 'porRevisar' ? colors.primary : colors.textSecondary }
            ]}
          >
            Por Revisar
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content list */}
      {filteredTopics.length === 0 ? (
        <EmptyState
          icon="document-text-outline"
          message={`No hay contenido ${activeTab}`}
        />
      ) : (
        <FlatList
          data={filteredTopics}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const tags = getTagsByTopic(item.id);
            const state = getUserTopicState(item.id);
            return (
              <TouchableOpacity
                style={[styles.contentCard, { backgroundColor: colors.surface }]}
                onPress={() => navigation.navigate('TopicReader', { topicId: item.id })}
                activeOpacity={0.7}
              >
                <View style={styles.contentHeader}>
                  <Ionicons name="book" size={24} color={colors.primary} />
                  <View style={styles.contentInfo}>
                    <Text style={[styles.contentTitle, { color: colors.text }]}>
                      {item.title}
                    </Text>
                    <Text style={[styles.contentSummary, { color: colors.textSecondary }]}>
                      {item.summary}
                    </Text>
                  </View>
                </View>
                
                {state.progressPct > 0 && (
                  <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
                    <View
                      style={[
                        styles.progressFill,
                        {
                          width: `${state.progressPct}%`,
                          backgroundColor: colors.progressGreen,
                        },
                      ]}
                    />
                  </View>
                )}
                
                <TouchableOpacity
                  style={[styles.startButton, { backgroundColor: colors.primary }]}
                  onPress={() => navigation.navigate('TopicReader', { topicId: item.id })}
                >
                  <Text style={styles.startButtonText}>
                    {state.readState === 'COMPLETED' ? 'Revisar' : 'Comenzar'}
                  </Text>
                </TouchableOpacity>
              </TouchableOpacity>
            );
          }}
        />
      )}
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
    paddingBottom: theme.spacing.sm,
  },
  title: {
    ...theme.typography.h3,
    fontWeight: '700',
  },
  breadcrumb: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  breadcrumbText: {
    ...theme.typography.small,
  },
  tabsContainer: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.md,
  },
  tabs: {
    flexDirection: 'row',
    borderRadius: theme.borderRadius.xl,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    alignItems: 'center',
    borderRadius: theme.borderRadius.lg,
  },
  activeTab: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: {
    ...theme.typography.caption,
    fontWeight: '600',
  },
  statusTabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  statusTab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  statusTabText: {
    ...theme.typography.caption,
    fontWeight: '600',
  },
  list: {
    padding: theme.spacing.md,
  },
  contentCard: {
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  contentHeader: {
    flexDirection: 'row',
    marginBottom: theme.spacing.md,
  },
  contentInfo: {
    flex: 1,
    marginLeft: theme.spacing.md,
  },
  contentTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.xs,
  },
  contentSummary: {
    ...theme.typography.caption,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: theme.spacing.md,
  },
  progressFill: {
    height: '100%',
  },
  startButton: {
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
  },
  startButtonText: {
    ...theme.typography.body,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});