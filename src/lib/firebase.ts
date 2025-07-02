// src/lib/firebase.ts

// Import Firebase functions using NPM packages
import { initializeApp, getApps } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut,
  updateProfile,
  setPersistence,
  browserLocalPersistence,
  sendPasswordResetEmail,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
export const firebaseConfig = {
  apiKey: "AIzaSyDOV0pTkfZZUZswX_S4DOBvFTvuSq4TY3U",
  authDomain: "sunridge-project.firebaseapp.com",
  projectId: "sunridge-project",
  storageBucket: "sunridge-project.firebasestorage.app",
  messagingSenderId: "1024559680050",
  appId: "1:1024559680050:web:1074372a3fc86c77af0a2b",
  measurementId: "G-9P9893N4TE"
};

// Initialize Firebase
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

const analytics = typeof window !== 'undefined' ? getAnalytics(app) : undefined;

// Get references to Auth and Firestore services
const auth = getAuth(app);
const db = getFirestore(app);

console.log("Firebase initialized with Auth and Firestore from firebase.ts!");

// Export services and common auth utilities
export {
  app,
  analytics,
  auth,
  db,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut,
  updateProfile,
  setPersistence,
  browserLocalPersistence,
  sendPasswordResetEmail,
};
