// ============================================================
// src/components/EmptyState.tsx
// Shown when there are no tasks in the current filter view
// ============================================================

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface EmptyStateProps {
  message?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  message = 'No tasks found.\nTap + to add your first task!',
}) => {
  return (
    <View style={styles.container}>
      {/* Unicode art checkmark as a simple illustration */}
      <Text style={styles.icon}>✅</Text>
      <Text style={styles.title}>All Clear!</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 80,
  },
  icon: {
    fontSize: 72,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#C5C5E8',
    marginBottom: 10,
  },
  message: {
    fontSize: 15,
    color: '#7A7A9D',
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default EmptyState;
