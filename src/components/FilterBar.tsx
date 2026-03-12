// ============================================================
// src/components/FilterBar.tsx
// Horizontal pill tabs: All | Pending | Completed
// ============================================================

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { FilterType } from '../types';

interface FilterBarProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: { all: number; pending: number; completed: number };
}

const FILTERS: { key: FilterType; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'completed', label: 'Completed' },
];

const FilterBar: React.FC<FilterBarProps> = ({ activeFilter, onFilterChange, counts }) => (
  <View style={styles.container}>
    {FILTERS.map(({ key, label }) => {
      const isActive = activeFilter === key;
      return (
        <TouchableOpacity
          key={key}
          style={[styles.pill, isActive && styles.pillActive]}
          onPress={() => onFilterChange(key)}
          activeOpacity={0.75}>
          <Text style={[styles.label, isActive && styles.labelActive]}>
            {label}
          </Text>
          {/* Task count badge */}
          <View style={[styles.countBadge, isActive && styles.countBadgeActive]}>
            <Text style={[styles.countText, isActive && styles.countTextActive]}>
              {counts[key]}
            </Text>
          </View>
        </TouchableOpacity>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 10,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#1C1C3A',
    borderWidth: 1,
    borderColor: '#2E2E5E',
    gap: 6,
  },
  pillActive: {
    backgroundColor: '#6C63FF',
    borderColor: '#6C63FF',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#7A7A9D',
  },
  labelActive: {
    color: '#FFFFFF',
  },
  countBadge: {
    backgroundColor: '#2E2E5E',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 1,
    minWidth: 20,
    alignItems: 'center',
  },
  countBadgeActive: {
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  countText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#7A7A9D',
  },
  countTextActive: {
    color: '#FFFFFF',
  },
});

export default FilterBar;
