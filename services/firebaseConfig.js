import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence, getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const firebaseConfig = {
  apiKey: "AIzaSyArfOQYqZ_f9tgB84XnxcZ5LWq1lBgGkdg",
  authDomain: "restaurante-f10d8.firebaseapp.com",
  projectId: "restaurante-f10d8",
  storageBucket: "restaurante-f10d8.firebasestorage.app",
  messagingSenderId: "778453475082",
  appId: "1:778453475082:web:7a0dc33d7cab908f2fe4f3"
};

// Guard against double app initialization
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

let auth;
try {
  auth = getAuth(app);
} catch (e) {
  if (Platform.OS === 'web') {
    auth = getAuth(app);
  } else {
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  }
}

const db = getFirestore(app);
export { auth, db };

