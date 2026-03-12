// ============================================================
// src/utils/dateUtils.ts
// ============================================================

/**
 * Formats an ISO date-time string to a human-readable date with time.
 * Example: "11 Mar 2026, 05:30 PM"
 */
export const formatDateTime = (iso: string): string => {
  if (!iso) return '';
  const date = new Date(iso);
  return date.toLocaleString('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

/**
 * Formats an ISO string to a date-only label.
 * Example: "11 Mar 2026"
 */
export const formatDate = (iso: string): string => {
  if (!iso) return '';
  const date = new Date(iso);
  return date.toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

/**
 * Returns true when the task deadline is in the past and the task is
 * not yet completed.
 */
export const isOverdue = (deadline: string, completed: boolean): boolean => {
  if (completed || !deadline) return false;
  return new Date(deadline) < new Date();
};
