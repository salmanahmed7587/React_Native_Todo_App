// ============================================================
// src/services/taskService.ts
//
// Wraps Cloud Firestore CRUD operations for tasks.
// Tasks are stored under:
//   /tasks/{taskId}   (with userId field for filtering)
// ============================================================

import firestore from '@react-native-firebase/firestore';
import { TASKS_COLLECTION } from '../firebase/firebaseConfig';
import { Task, TaskInput } from '../types';

/**
 * Adds a new task for the given user.
 * Returns the auto-generated task id.
 */
export const addTask = async (userId: string, input: TaskInput): Promise<string> => {
  const newTask: Omit<Task, 'id'> = {
    ...input,
    userId,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  const docRef = await firestore().collection(TASKS_COLLECTION).add(newTask);
  return docRef.id;
};

/**
 * Sets up a real-time listener for all tasks belonging to userId.
 * Returns the unsubscribe function so the caller can clean up.
 *
 * Tasks are ordered by createdAt descending (newest first).
 */
export const listenToTasks = (
  userId: string,
  onUpdate: (tasks: Task[]) => void,
  onError: (error: Error) => void,
): (() => void) => {
  const unsubscribe = firestore()
    .collection(TASKS_COLLECTION)
    .where('userId', '==', userId)
    .orderBy('createdAt', 'desc')
    .onSnapshot(
      snapshot => {
        const tasks: Task[] = snapshot.docs.map(doc => ({
          id: doc.id,
          ...(doc.data() as Omit<Task, 'id'>),
        }));
        onUpdate(tasks);
      },
      error => onError(error),
    );

  return unsubscribe;
};

/**
 * Updates an existing task document (partial update).
 */
export const updateTask = async (taskId: string, updates: Partial<Task>): Promise<void> => {
  await firestore().collection(TASKS_COLLECTION).doc(taskId).update(updates);
};

/**
 * Toggles the completed status of a task.
 */
export const toggleTaskComplete = async (taskId: string, current: boolean): Promise<void> => {
  await firestore().collection(TASKS_COLLECTION).doc(taskId).update({
    completed: !current,
  });
};

/**
 * Permanently deletes a task document.
 */
export const deleteTask = async (taskId: string): Promise<void> => {
  await firestore().collection(TASKS_COLLECTION).doc(taskId).delete();
};
