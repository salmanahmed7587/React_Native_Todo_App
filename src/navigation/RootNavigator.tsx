// ============================================================
// src/navigation/RootNavigator.tsx
//
// The root navigator decides which stack to show based on the
// current auth state.  A splash/loading screen is shown while
// Firebase resolves the persisted session.
// ============================================================

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import useAuth from '../hooks/useAuth';
import AuthStack from './AuthStack';
import AppStack from './AppStack';

const RootNavigator: React.FC = () => {
  const { user, loading } = useAuth();

  // While Firebase is determining if a session exists, show a spinner
  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#6C63FF" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {/* Show AuthStack when no user is authenticated, AppStack otherwise */}
      {user ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F0F23',
  },
});

export default RootNavigator;
