// ============================================================
// src/context/TaskContext.tsx
//
// Manages the task list state for the authenticated user.
// Sets up a real-time Firestore listener and provides CRUD
// actions and filtering to the rest of the app.
// ============================================================

import React, {
  createContext,
  useState,
  useEffect,
  useCallback,
  useContext,
  ReactNode,
} from 'react';
import { Task, TaskInput, FilterType } from '../types';
import {
  addTask as addTaskService,
  listenToTasks,
  updateTask as updateTaskService,
  deleteTask as deleteTaskService,
  toggleTaskComplete as toggleTaskCompleteService,
} from '../services/taskService';
import { AuthContext } from './AuthContext';

// ---- Context shape ---- //
interface TaskContextType {
  tasks: Task[];          // full list from Firestore
  filteredTasks: Task[];  // tasks after applying the active filter
  loading: boolean;
  refreshing: boolean;
  filter: FilterType;
  setFilter: (f: FilterType) => void;
  addTask: (input: TaskInput) => Promise<void>;
  updateTask: (taskId: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  toggleComplete: (taskId: string, current: boolean) => Promise<void>;
  onRefresh: () => void;
}

export const TaskContext = createContext<TaskContextType>({
  tasks: [],
  filteredTasks: [],
  loading: false,
  refreshing: false,
  filter: 'all',
  setFilter: () => {},
  addTask: async () => {},
  updateTask: async () => {},
  deleteTask: async () => {},
  toggleComplete: async () => {},
  onRefresh: () => {},
});

interface TaskProviderProps {
  children: ReactNode;
}

export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  const { user } = useContext(AuthContext);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [filter, setFilter] = useState<FilterType>('all');

  // Derive filtered tasks from the master list + current filter
  const filteredTasks: Task[] = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true; // 'all'
  });

  useEffect(() => {
    if (!user) {
      // Clear tasks when user logs out
      setTasks([]);
      return;
    }

    setLoading(true);

    /**
     * listenToTasks returns an unsubscribe function.
     * This keeps the UI in sync with Firestore in real time.
     */
    const unsubscribe = listenToTasks(
      user.uid,
      updatedTasks => {
        setTasks(updatedTasks);
        setLoading(false);
        setRefreshing(false);
      },
      error => {
        console.error('Firestore listener error:', error);
        setLoading(false);
        setRefreshing(false);
      },
    );

    // Cleanup listener when user changes or component unmounts
    return unsubscribe;
  }, [user]);

  const addTask = useCallback(
    async (input: TaskInput) => {
      if (!user) return;
      await addTaskService(user.uid, input);
    },
    [user],
  );

  const updateTask = useCallback(async (taskId: string, updates: Partial<Task>) => {
    await updateTaskService(taskId, updates);
  }, []);

  const deleteTask = useCallback(async (taskId: string) => {
    await deleteTaskService(taskId);
  }, []);

  const toggleComplete = useCallback(async (taskId: string, current: boolean) => {
    await toggleTaskCompleteService(taskId, current);
  }, []);

  // Pull-to-refresh simply triggers the refreshing indicator;
  // the Firestore listener will deliver the latest data
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // The existing listener is already live; the flag resets in the
    // onSnapshot callback above
  }, []);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        filteredTasks,
        loading,
        refreshing,
        filter,
        setFilter,
        addTask,
        updateTask,
        deleteTask,
        toggleComplete,
        onRefresh,
      }}>
      {children}
    </TaskContext.Provider>
  );
};
