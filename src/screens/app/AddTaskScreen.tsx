// ============================================================
// src/screens/app/AddTaskScreen.tsx
//
// Form to create a new task with:
//   - Title, Description (text inputs)
//   - Date & Time picker (using @react-native-community/datetimepicker)
//   - Deadline picker
//   - Priority selector (Low / Medium / High)
//   - Form validation
// ============================================================

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  Alert,
  SafeAreaView,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList, Priority } from '../../types';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';
import useTasks from '../../hooks/useTasks';
import { validateTask, TaskErrors } from '../../utils/validationUtils';
import { formatDateTime, formatDate } from '../../utils/dateUtils';

type AddTaskScreenProps = {
  navigation: NativeStackNavigationProp<AppStackParamList, 'AddTask'>;
};

const PRIORITIES: { key: Priority; label: string; color: string }[] = [
  { key: 'low', label: 'Low', color: '#4ADE80' },
  { key: 'medium', label: 'Medium', color: '#FBBF24' },
  { key: 'high', label: 'High', color: '#F87171' },
];

const AddTaskScreen: React.FC<AddTaskScreenProps> = ({ navigation }) => {
  const { addTask } = useTasks();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dateTime, setDateTime] = useState<Date | null>(null);
  const [deadline, setDeadline] = useState<Date | null>(null);
  const [priority, setPriority] = useState<Priority>('medium');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<TaskErrors>({});

  // Date picker visibility state
  const [showDateTimePicker, setShowDateTimePicker] = useState(false);
  const [showDeadlinePicker, setShowDeadlinePicker] = useState(false);
  // Track which picker mode (date first, then time)
  const [dateTimeMode, setDateTimeMode] = useState<'date' | 'time'>('date');

  // ---- Date & Time picker handlers ---- //
  const handleDateTimeChange = (_: any, selected?: Date) => {
    if (!selected) {
      setShowDateTimePicker(false);
      return;
    }
    if (dateTimeMode === 'date') {
      setDateTime(selected);
      if (Platform.OS === 'android') {
        // On Android, after picking the date, immediately open the time picker
        setDateTimeMode('time');
      }
    } else {
      // Merge selected time into the previously picked date
      const merged = new Date(dateTime || selected);
      merged.setHours(selected.getHours(), selected.getMinutes());
      setDateTime(merged);
      setShowDateTimePicker(false);
      setDateTimeMode('date'); // reset for next open
    }
  };

  const handleDeadlineChange = (_: any, selected?: Date) => {
    setShowDeadlinePicker(Platform.OS === 'ios');
    if (selected) setDeadline(selected);
  };

  const handleSave = async () => {
    const dtISO = dateTime ? dateTime.toISOString() : '';
    const dlISO = deadline ? deadline.toISOString() : '';

    const validationErrors = validateTask(title, description, dtISO, dlISO);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setLoading(true);

    try {
      await addTask({
        title: title.trim(),
        description: description.trim(),
        dateTime: dtISO,
        deadline: dlISO,
        priority,
      });
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save task. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Task</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.form}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {/* Title */}
        <AppInput
          label="Title *"
          placeholder="Task title"
          value={title}
          onChangeText={setTitle}
          error={errors.title}
        />

        {/* Description */}
        <AppInput
          label="Description *"
          placeholder="Describe your task..."
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          style={styles.textArea}
          error={errors.description}
        />

        {/* Date & Time */}
        <Text style={styles.fieldLabel}>Date & Time *</Text>
        <TouchableOpacity
          style={[styles.pickerBtn, errors.dateTime ? styles.pickerBtnError : null]}
          onPress={() => {
            setDateTimeMode('date');
            setShowDateTimePicker(true);
          }}>
          <Text style={dateTime ? styles.pickerValueText : styles.pickerPlaceholder}>
            {dateTime ? formatDateTime(dateTime.toISOString()) : 'Select date & time'}
          </Text>
          <Text style={styles.pickerIcon}>📅</Text>
        </TouchableOpacity>
        {errors.dateTime ? <Text style={styles.errorText}>{errors.dateTime}</Text> : null}

        {showDateTimePicker && (
          <DateTimePicker
            value={dateTime || new Date()}
            mode={dateTimeMode}
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={handleDateTimeChange}
            minimumDate={new Date()}
          />
        )}

        {/* Deadline */}
        <Text style={[styles.fieldLabel, { marginTop: 14 }]}>Deadline *</Text>
        <TouchableOpacity
          style={[styles.pickerBtn, errors.deadline ? styles.pickerBtnError : null]}
          onPress={() => setShowDeadlinePicker(true)}>
          <Text style={deadline ? styles.pickerValueText : styles.pickerPlaceholder}>
            {deadline ? formatDate(deadline.toISOString()) : 'Select deadline'}
          </Text>
          <Text style={styles.pickerIcon}>⏰</Text>
        </TouchableOpacity>
        {errors.deadline ? <Text style={styles.errorText}>{errors.deadline}</Text> : null}

        {showDeadlinePicker && (
          <DateTimePicker
            value={deadline || new Date()}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={handleDeadlineChange}
            minimumDate={new Date()}
          />
        )}

        {/* Priority Selector */}
        <Text style={[styles.fieldLabel, { marginTop: 14 }]}>Priority</Text>
        <View style={styles.priorityRow}>
          {PRIORITIES.map(({ key, label, color }) => (
            <TouchableOpacity
              key={key}
              style={[
                styles.priorityBtn,
                priority === key && { borderColor: color, backgroundColor: `${color}22` },
              ]}
              onPress={() => setPriority(key)}
              activeOpacity={0.8}>
              <View style={[styles.priorityDot, { backgroundColor: color }]} />
              <Text
                style={[
                  styles.priorityLabel,
                  priority === key && { color },
                ]}>
                {label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Save Button */}
        <AppButton
          title="Save Task"
          onPress={handleSave}
          loading={loading}
          style={styles.saveBtn}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F23' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2E2E5E',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#1C1C3A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: { color: '#FFFFFF', fontSize: 20 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  form: { padding: 20, paddingBottom: 60 },
  textArea: { height: 100, paddingTop: 12 },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#C5C5E8',
    marginBottom: 6,
  },
  pickerBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1C1C3A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2E2E5E',
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 4,
  },
  pickerBtnError: { borderColor: '#FF6B6B' },
  pickerPlaceholder: { fontSize: 15, color: '#7A7A9D' },
  pickerValueText: { fontSize: 15, color: '#FFFFFF' },
  pickerIcon: { fontSize: 18 },
  errorText: {
    fontSize: 12,
    color: '#FF6B6B',
    marginBottom: 4,
    marginLeft: 4,
  },
  priorityRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 8,
  },
  priorityBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#2E2E5E',
    backgroundColor: '#1C1C3A',
  },
  priorityDot: { width: 8, height: 8, borderRadius: 4 },
  priorityLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#7A7A9D',
  },
  saveBtn: { marginTop: 28 },
});

export default AddTaskScreen;
