// ============================================================
// src/navigation/AppStack.tsx
// Navigation stack for authenticated users
// ============================================================

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppStackParamList } from '../types';
import HomeScreen from '../screens/app/HomeScreen';
import AddTaskScreen from '../screens/app/AddTaskScreen';
import TaskDetailScreen from '../screens/app/TaskDetailScreen';

const Stack = createNativeStackNavigator<AppStackParamList>();

const AppStack: React.FC = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      contentStyle: { backgroundColor: '#0F0F23' },
      animation: 'slide_from_right',
    }}>
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen name="AddTask" component={AddTaskScreen} />
    <Stack.Screen name="EditTask" component={TaskDetailScreen} />
    <Stack.Screen name="TaskDetail" component={TaskDetailScreen} />
  </Stack.Navigator>
);

export default AppStack;
