// ============================================================
// src/services/authService.ts
//
// Wraps Firebase Authentication operations.
// All functions return Promises and throw on error so callers
// can display appropriate error messages.
// ============================================================

import { auth } from '../firebase/firebaseConfig';
import firestore from '@react-native-firebase/firestore';
import { USERS_COLLECTION } from '../firebase/firebaseConfig';

/**
 * Registers a new user with email & password and saves their
 * display name to Firestore.
 */
export const registerUser = async (
  name: string,
  email: string,
  password: string,
): Promise<void> => {
  // Step 1: Create the Firebase Auth account
  const userCredential = await auth().createUserWithEmailAndPassword(email, password);

  // Step 2: Update the display name on the Auth profile
  await userCredential.user.updateProfile({ displayName: name });

  // Step 3: Persist user info in Firestore for future reference
  await firestore().collection(USERS_COLLECTION).doc(userCredential.user.uid).set({
    uid: userCredential.user.uid,
    name,
    email,
    createdAt: new Date().toISOString(),
  });
};

/**
 * Signs in an existing user with email & password.
 * Firebase throws FirebaseAuthError on invalid credentials.
 */
export const loginUser = async (email: string, password: string): Promise<void> => {
  await auth().signInWithEmailAndPassword(email, password);
};

/**
 * Signs the current user out.
 */
export const logoutUser = async (): Promise<void> => {
  await auth().signOut();
};
