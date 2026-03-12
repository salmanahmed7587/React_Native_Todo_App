# 📱 TodoApp – Setup Guide

Complete step-by-step instructions to configure and run the React Native To-Do App.

---

## Prerequisites

| Tool | Required Version |
|------|-----------------|
| Node.js | ≥ 18 |
| JDK | 17 (recommended) |
| Android Studio | Ladybug or newer |
| Android SDK | API 34+ |
| React Native CLI | Latest |

---

## Step 1 – Install Dependencies

```bash
cd TodoApp
npm install
```

---

## Step 2 – Firebase Project Setup

### 2.1 Create a Firebase Project

1. Go to [https://console.firebase.google.com](https://console.firebase.google.com)
2. Click **Add Project** → name it `TodoApp` → click through
3. Enable **Google Analytics** (optional)

### 2.2 Enable Authentication

1. In the Firebase console → **Authentication** → **Get started**
2. Enable **Email/Password** provider → **Save**

### 2.3 Enable Cloud Firestore

1. **Firestore Database** → **Create database** → **Start in test mode** (for development)
2. Choose a region close to you → **Done**

### 2.4 Add Android App

1. **Project Overview** → click **Android** icon
2. Package name: `com.todoapp`
3. App nickname: `TodoApp`
4. Click **Register App**
5. **Download `google-services.json`**
6. Place it at:
   ```
   TodoApp/android/app/google-services.json
   ```
7. Skip the "Add Firebase SDK" step (already handled in the code)
8. Click **Next → Continue to Console**

### 2.5 Firestore Security Rules (Production)

After development, update rules in the Firebase console:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /tasks/{taskId} {
      allow read, write: if request.auth != null
        && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null;
    }
    match /users/{userId} {
      allow read, write: if request.auth != null
        && request.auth.uid == userId;
    }
  }
}
```

---

## Step 3 – iOS Setup (Mac Only)

```bash
cd ios
pod install
cd ..
```

Add your `GoogleService-Info.plist` (downloaded from Firebase → iOS app) to:
```
TodoApp/ios/TodoApp/GoogleService-Info.plist
```

---

## Step 4 – Run on Android

### Start Metro Bundler
```bash
npx react-native start --reset-cache
```

### In a separate terminal:
```bash
npx react-native run-android
```

---

## Step 5 – Run on iOS (Mac Only)

```bash
npx react-native run-ios
```

---

## Authentication Flow Explanation

```
App Launch
    │
    ▼
AuthProvider mounts
    │
    ▼
Firebase onAuthStateChanged fires
    │
    ├─── No user? → loading=false → RootNavigator shows AuthStack
    │         ├── LoginScreen: email + password → auth().signInWithEmailAndPassword()
    │         └── RegisterScreen: name + email + password → auth().createUserWithEmailAndPassword()
    │
    └─── User exists (token cached)? → loading=false → RootNavigator shows AppStack
              ├── HomeScreen: FlatList from Firestore real-time listener
              ├── AddTaskScreen: form → addDoc() to /tasks collection
              ├── TaskDetailScreen: pre-filled form → updateDoc()
              └── Logout: auth().signOut() → RootNavigator switches back to AuthStack
```

**Session Persistence**: `@react-native-firebase/auth` automatically persists the auth token using the device's native secure storage. No extra AsyncStorage configuration needed.

---

## All npm Packages Installed

```bash
npm install \
  @react-navigation/native \
  @react-navigation/native-stack \
  @react-navigation/stack \
  react-native-screens \
  react-native-safe-area-context \
  react-native-gesture-handler \
  react-native-reanimated \
  react-native-vector-icons \
  @react-native-firebase/app \
  @react-native-firebase/auth \
  @react-native-firebase/firestore \
  @react-native-async-storage/async-storage \
  @react-native-community/datetimepicker \
  moment
```

---

## Folder Structure

```
TodoApp/
├── android/
│   └── app/
│       └── google-services.json    ← YOU MUST ADD THIS
├── ios/
│   └── TodoApp/
│       └── GoogleService-Info.plist ← Add this for iOS
├── src/
│   ├── components/
│   │   ├── AppButton.tsx
│   │   ├── AppInput.tsx
│   │   ├── EmptyState.tsx
│   │   ├── FilterBar.tsx
│   │   ├── LoadingOverlay.tsx
│   │   ├── PriorityBadge.tsx
│   │   └── TaskCard.tsx
│   ├── context/
│   │   ├── AuthContext.tsx
│   │   └── TaskContext.tsx
│   ├── firebase/
│   │   └── firebaseConfig.ts
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   └── useTasks.ts
│   ├── navigation/
│   │   ├── AppStack.tsx
│   │   ├── AuthStack.tsx
│   │   └── RootNavigator.tsx
│   ├── screens/
│   │   ├── auth/
│   │   │   ├── LoginScreen.tsx
│   │   │   └── RegisterScreen.tsx
│   │   └── app/
│   │       ├── AddTaskScreen.tsx
│   │       ├── HomeScreen.tsx
│   │       └── TaskDetailScreen.tsx
│   ├── services/
│   │   ├── authService.ts
│   │   └── taskService.ts
│   ├── types/
│   │   └── index.ts
│   └── utils/
│       ├── dateUtils.ts
│       └── validationUtils.ts
└── App.tsx
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `google-services.json not found` | Download from Firebase console and place in `android/app/` |
| `Failed to resolve: com.google.firebase` | Run `cd android && ./gradlew clean` |
| Metro cache issues | `npx react-native start --reset-cache` |
| Android build fails | Check JDK version is 17 |
| `auth/network-request-failed` | Check device/emulator has internet access |
