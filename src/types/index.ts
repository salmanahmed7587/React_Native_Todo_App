// ============================================================
// src/types/index.ts
// Centralised TypeScript type definitions for the entire app
// ============================================================

// --------------- Task Priority ---------------
export type Priority = 'low' | 'medium' | 'high';

// --------------- Filter ---------------
export type FilterType = 'all' | 'completed' | 'pending';

// --------------- Task ---------------
export interface Task {
  id: string;           // Firestore document ID
  userId: string;       // UID of the owning user
  title: string;
  description: string;
  dateTime: string;     // ISO string – scheduled date & time
  deadline: string;     // ISO string – task deadline
  priority: Priority;
  completed: boolean;
  createdAt: string;    // ISO string
}

// Used when creating/editing – id, userId, completed, createdAt are auto-populated
export type TaskInput = Omit<Task, 'id' | 'userId' | 'completed' | 'createdAt'>;

// --------------- Auth User ---------------
export interface AuthUser {
  uid: string;
  email: string | null;
  displayName?: string | null;
}

// --------------- Navigation Param Lists ---------------
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type AppStackParamList = {
  Home: undefined;
  AddTask: undefined;
  EditTask: { task: Task };
  TaskDetail: { task: Task };
};
