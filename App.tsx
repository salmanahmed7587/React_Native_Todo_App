// ============================================================
// App.tsx – Application entry point
//
// Wraps the entire app with:
//   1. AuthProvider  – provides auth state everywhere
//   2. TaskProvider  – provides task state everywhere (reads auth state)
//   3. RootNavigator – renders AuthStack or AppStack based on auth
// ============================================================

import React from 'react';
import { StatusBar } from 'react-native';
import { AuthProvider } from './src/context/AuthContext';
import { TaskProvider } from './src/context/TaskContext';
import RootNavigator from './src/navigation/RootNavigator';

const App: React.FC = () => {
  return (
    <AuthProvider>
      {/*
       * TaskProvider must be inside AuthProvider because it reads
       * AuthContext (via useContext) to know the current userId.
       */}
      <TaskProvider>
        <StatusBar barStyle="light-content" backgroundColor="#0F0F23" />
        <RootNavigator />
      </TaskProvider>
    </AuthProvider>
  );
};

export default App;
