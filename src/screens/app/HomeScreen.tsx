// ============================================================
// src/screens/app/HomeScreen.tsx
//
// Main task list screen. Features:
//   - Greeting header with user name + logout
//   - FilterBar (All / Pending / Completed)
//   - FlatList with TaskCard items
//   - Pull-to-refresh
//   - Floating action button (FAB) to add tasks
//   - EmptyState when no tasks
// ============================================================

import React, { useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList, Task } from '../../types';
import TaskCard from '../../components/TaskCard';
import FilterBar from '../../components/FilterBar';
import EmptyState from '../../components/EmptyState';
import useAuth from '../../hooks/useAuth';
import useTasks from '../../hooks/useTasks';

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<AppStackParamList, 'Home'>;
};

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { user, logout } = useAuth();
  const {
    tasks,
    filteredTasks,
    loading,
    refreshing,
    filter,
    setFilter,
    toggleComplete,
    deleteTask,
    onRefresh,
  } = useTasks();

  // Count per status for the FilterBar badges
  const counts = {
    all: tasks.length,
    pending: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
  };

  const handleToggle = useCallback(
    (task: Task) => {
      toggleComplete(task.id, task.completed);
    },
    [toggleComplete],
  );

  const handleDelete = useCallback(
    (taskId: string) => {
      deleteTask(taskId);
    },
    [deleteTask],
  );

  const handleEdit = useCallback(
    (task: Task) => {
      navigation.navigate('EditTask', { task });
    },
    [navigation],
  );

  const displayName = user?.displayName || user?.email?.split('@')[0] || 'User';

  return (
    <SafeAreaView style={styles.container}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {displayName} 👋</Text>
          <Text style={styles.subtitle}>
            {counts.pending} pending · {counts.completed} completed
          </Text>
        </View>
        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* ── Filter Bar ── */}
      <FilterBar
        activeFilter={filter}
        onFilterChange={setFilter}
        counts={counts}
      />

      {/* ── Task List ── */}
      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#6C63FF" />
        </View>
      ) : (
        <FlatList
          data={filteredTasks}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TaskCard
              task={item}
              onToggleComplete={handleToggle}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          )}
          contentContainerStyle={
            filteredTasks.length === 0 ? styles.emptyContainer : styles.listContent
          }
          ListEmptyComponent={
            <EmptyState
              message={
                filter === 'completed'
                  ? 'No completed tasks yet.'
                  : filter === 'pending'
                  ? 'No pending tasks. Great job!'
                  : 'No tasks yet.\nTap + to add your first task!'
              }
            />
          }
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#6C63FF"
              colors={['#6C63FF']}
            />
          }
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* ── FAB (Add Task) ── */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddTask')}
        activeOpacity={0.85}>
        <Text style={styles.fabIcon}>＋</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F23',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 13,
    color: '#7A7A9D',
    marginTop: 2,
  },
  logoutBtn: {
    backgroundColor: '#1C1C3A',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2E2E5E',
  },
  logoutText: {
    color: '#FF6B6B',
    fontWeight: '600',
    fontSize: 13,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingBottom: 100,
    paddingTop: 4,
  },
  emptyContainer: {
    flexGrow: 1,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 24,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#6C63FF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
  },
  fabIcon: {
    fontSize: 28,
    color: '#FFFFFF',
    lineHeight: 32,
  },
});

export default HomeScreen;
