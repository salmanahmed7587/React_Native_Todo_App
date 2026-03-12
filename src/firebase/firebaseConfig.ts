// ============================================================
// src/firebase/firebaseConfig.ts
//
// @react-native-firebase reads credentials automatically from:
//   Android → android/app/google-services.json
//   iOS     → ios/GoogleService-Info.plist
//
// No manual key configuration needed here.
// Just import auth / firestore from this file throughout the app.
// ============================================================

import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

// Re-export for convenience
export { auth, firestore };

// Firestore collection helpers
export const TASKS_COLLECTION = 'tasks';
export const USERS_COLLECTION = 'users';
