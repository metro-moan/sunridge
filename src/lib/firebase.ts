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
  apiKey: "I WILL REPLACE THIS",
  authDomain: "I WILL REPLACE THIS",
  projectId: "sunridge-project",
  storageBucket: "I WILL REPLACE THIS",
  messagingSenderId: "I WILL REPLACE THIS",
  appId: "I WILL REPLACE THIS",
  measurementId: "I WILL REPLACE THIS"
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
