// ============================================================
// src/components/PriorityBadge.tsx
// Colour-coded pill showing Low / Medium / High priority
// ============================================================

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Priority } from '../types';

interface PriorityBadgeProps {
  priority: Priority;
}

// Map priority to display label + colours
const PRIORITY_CONFIG: Record<Priority, { label: string; bg: string; text: string }> = {
  low: { label: 'Low', bg: '#1A3D2E', text: '#4ADE80' },
  medium: { label: 'Medium', bg: '#3D2E10', text: '#FBBF24' },
  high: { label: 'High', bg: '#3D1212', text: '#F87171' },
};

const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority }) => {
  const config = PRIORITY_CONFIG[priority];

  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      {/* Colour dot indicator */}
      <View style={[styles.dot, { backgroundColor: config.text }]} />
      <Text style={[styles.label, { color: config.text }]}>{config.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 5,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});

export default PriorityBadge;
