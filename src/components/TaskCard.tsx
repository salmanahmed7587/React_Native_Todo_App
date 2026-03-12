// ============================================================
// src/components/TaskCard.tsx
//
// Displays a single task in the FlatList.
// Features:
//   - Complete toggle (checkbox)
//   - Priority badge
//   - Deadline with overdue indicator
//   - Edit and Delete action buttons
//   - Strikethrough title on completion
//   - Slide-in mount animation
// ============================================================

import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Animated,
} from 'react-native';
import { Task } from '../types';
import PriorityBadge from './PriorityBadge';
import { formatDate, formatDateTime, isOverdue } from '../utils/dateUtils';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onEdit: (task: Task) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onToggleComplete,
  onDelete,
  onEdit,
}) => {
  // Animate the card sliding in from the left when first mounted
  const translateX = useRef(new Animated.Value(-50)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateX, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [opacity, translateX]);

  const overdue = isOverdue(task.deadline, task.completed);

  const handleDelete = () => {
    Alert.alert(
      'Delete Task',
      `Are you sure you want to delete "${task.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onDelete(task.id),
        },
      ],
    );
  };

  return (
    <Animated.View style={[styles.card, { transform: [{ translateX }], opacity }]}>
      {/* Left border accent colour based on priority */}
      <View
        style={[
          styles.priorityAccent,
          task.priority === 'high'
            ? styles.accentHigh
            : task.priority === 'medium'
            ? styles.accentMedium
            : styles.accentLow,
        ]}
      />

      <View style={styles.body}>
        {/* Top row: checkbox + title */}
        <View style={styles.rowTop}>
          <TouchableOpacity
            style={[styles.checkbox, task.completed && styles.checkboxChecked]}
            onPress={() => onToggleComplete(task)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            {task.completed && <Text style={styles.checkmark}>✓</Text>}
          </TouchableOpacity>

          <Text
            style={[styles.title, task.completed && styles.titleCompleted]}
            numberOfLines={1}>
            {task.title}
          </Text>
        </View>

        {/* Description */}
        <Text style={styles.description} numberOfLines={2}>
          {task.description}
        </Text>

        {/* Meta row: priority + date/time */}
        <View style={styles.rowMeta}>
          <PriorityBadge priority={task.priority} />
          <Text style={styles.metaText}>🕒 {formatDateTime(task.dateTime)}</Text>
        </View>

        {/* Deadline row */}
        <View style={styles.rowDeadline}>
          <Text style={[styles.deadlineText, overdue && styles.overdueText]}>
            {overdue ? '⚠️' : '📅'} Deadline: {formatDate(task.deadline)}
            {overdue ? '  OVERDUE' : ''}
          </Text>
        </View>

        {/* Status + actions */}
        <View style={styles.rowBottom}>
          {/* Status pill */}
          <View
            style={[
              styles.statusBadge,
              task.completed ? styles.statusCompleted : styles.statusPending,
            ]}>
            <Text
              style={[
                styles.statusText,
                task.completed ? styles.statusTextCompleted : styles.statusTextPending,
              ]}>
              {task.completed ? 'Completed' : 'Pending'}
            </Text>
          </View>

          {/* Edit & Delete */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.editBtn}
              onPress={() => onEdit(task)}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Text style={styles.editIcon}>✏️</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={handleDelete}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Text style={styles.deleteIcon}>🗑️</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#1C1C3A',
    borderRadius: 16,
    marginHorizontal: 20,
    marginVertical: 6,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  priorityAccent: {
    width: 4,
  },
  accentHigh: { backgroundColor: '#F87171' },
  accentMedium: { backgroundColor: '#FBBF24' },
  accentLow: { backgroundColor: '#4ADE80' },
  body: {
    flex: 1,
    padding: 14,
  },
  rowTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#6C63FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkboxChecked: {
    backgroundColor: '#6C63FF',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: '#7A7A9D',
  },
  description: {
    fontSize: 13,
    color: '#9999BB',
    marginBottom: 10,
    lineHeight: 18,
  },
  rowMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 6,
  },
  metaText: {
    fontSize: 12,
    color: '#7A7A9D',
  },
  rowDeadline: {
    marginBottom: 10,
  },
  deadlineText: {
    fontSize: 12,
    color: '#7A7A9D',
  },
  overdueText: {
    color: '#F87171',
    fontWeight: '600',
  },
  rowBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  statusCompleted: {
    backgroundColor: '#1A3D2E',
  },
  statusPending: {
    backgroundColor: '#2E2E10',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statusTextCompleted: { color: '#4ADE80' },
  statusTextPending: { color: '#FBBF24' },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  editBtn: {
    padding: 4,
  },
  editIcon: {
    fontSize: 18,
  },
  deleteBtn: {
    padding: 4,
  },
  deleteIcon: {
    fontSize: 18,
  },
});

export default TaskCard;
