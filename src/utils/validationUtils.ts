// ============================================================
// src/utils/validationUtils.ts
// ============================================================

/** Simple email format check */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

/** Password must be at least 6 characters */
export const isValidPassword = (password: string): boolean => {
  return password.length >= 6;
};

export interface LoginErrors {
  email?: string;
  password?: string;
}

export interface RegisterErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export interface TaskErrors {
  title?: string;
  description?: string;
  dateTime?: string;
  deadline?: string;
}

/** Validates Login form fields and returns an errors object */
export const validateLogin = (email: string, password: string): LoginErrors => {
  const errors: LoginErrors = {};
  if (!email.trim()) errors.email = 'Email is required';
  else if (!isValidEmail(email)) errors.email = 'Enter a valid email';
  if (!password.trim()) errors.password = 'Password is required';
  else if (!isValidPassword(password)) errors.password = 'Password must be at least 6 characters';
  return errors;
};

/** Validates Register form fields */
export const validateRegister = (
  name: string,
  email: string,
  password: string,
  confirmPassword: string,
): RegisterErrors => {
  const errors: RegisterErrors = {};
  if (!name.trim()) errors.name = 'Name is required';
  if (!email.trim()) errors.email = 'Email is required';
  else if (!isValidEmail(email)) errors.email = 'Enter a valid email';
  if (!password.trim()) errors.password = 'Password is required';
  else if (!isValidPassword(password)) errors.password = 'Password must be at least 6 characters';
  if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match';
  return errors;
};

/** Validates Add/Edit Task form fields */
export const validateTask = (
  title: string,
  description: string,
  dateTime: string,
  deadline: string,
): TaskErrors => {
  const errors: TaskErrors = {};
  if (!title.trim()) errors.title = 'Title is required';
  if (!description.trim()) errors.description = 'Description is required';
  if (!dateTime) errors.dateTime = 'Date & Time is required';
  if (!deadline) errors.deadline = 'Deadline is required';
  return errors;
};
