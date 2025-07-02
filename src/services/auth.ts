// src/services/auth.ts
'use client';

import {
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut,
  setPersistence,
  browserLocalPersistence,
  sendPasswordResetEmail,
  updateProfile as firebaseUpdateProfile, // Aliased to prevent naming conflicts
} from '@/lib/firebase';
import type { User, UserCredential } from 'firebase/auth';

/**
 * Ensures that the user's session is persisted across browser sessions.
 */
export async function checkSessionPersistence(): Promise<void> {
  try {
    await setPersistence(auth, browserLocalPersistence);
  } catch (error) {
    console.error("Error setting session persistence:", error);
    throw error;
  }
}

/**
 * Wraps the Firebase onAuthStateChanged listener.
 * @param callback - The function to call when the auth state changes.
 * @returns The unsubscribe function.
 */
export function onAuthChange(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

/**
 * Signs up a new user with email and password.
 * @param email - The user's email.
 * @param password - The user's password.
 * @returns A promise that resolves with the user credential.
 */
export async function signUpUser(email: string, password: string): Promise<UserCredential> {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    // You can update the user's profile here if needed, e.g., with a display name
    await firebaseUpdateProfile(userCredential.user, { // Use aliased import
        displayName: email.split('@')[0] || 'New User',
    });
    return userCredential;
  } catch (error) {
    console.error("Error signing up:", error);
    throw error;
  }
}

/**
 * Signs in a user with email and password.
 * @param email - The user's email.
 * @param password - The user's password.
 * @returns A promise that resolves with the user credential.
 */
export async function signInWithEmailPassword(email: string, password: string): Promise<UserCredential> {
  try {
    return await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.error("Error signing in with email/password:", error);
    throw error;
  }
}

/**
 * Signs in a user with Google. Throws an error if the user is new.
 * @returns A promise that resolves with the user credential for existing users.
 */
export async function signInWithGoogle(): Promise<UserCredential> {
    const provider = new GoogleAuthProvider();
    try {
        const result = await signInWithPopup(auth, provider);
        const isNewUser = result.user.metadata.creationTime === result.user.metadata.lastSignInTime;
        
        if (isNewUser) {
            await signOut(auth); // Sign out the new user immediately
            throw new Error("New users must be registered by an administrator.");
        }
        return result;
    } catch (error) {
        console.error("Error signing in with Google:", error);
        throw error; // Re-throw the component to handle
    }
}

/**
 * Signs out the current user.
 * @returns A promise that resolves when sign-out is complete.
 */
export async function signOutUser(): Promise<void> {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Error signing out:", error);
    throw error;
  }
}

/**
 * Sends a password reset email to the given email address.
 * @param email - The user's email.
 * @returns A promise that resolves when the email is sent.
 */
export async function requestPasswordReset(email: string): Promise<void> {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    console.error("Error sending password reset email:", error);
    throw error;
  }
}

/**
 * Updates a user's profile in Firebase Authentication (e.g., displayName, photoURL).
 * This function wraps the Firebase Auth `updateProfile` method.
 * @param user The Firebase User object (usually `auth.currentUser`).
 * @param profileUpdates An object containing the profile properties to update (e.g., { displayName: 'New Name' }).
 * @returns A Promise that resolves when the profile is updated.
 */
export async function updateProfile(user: User, profileUpdates: { displayName?: string | null; photoURL?: string | null; }) {
  try {
    // Ensure a user object is provided
    if (!user) {
      throw new Error("No authenticated user found to update profile.");
    }
    await firebaseUpdateProfile(user, profileUpdates);
  } catch (error) {
    console.error('Error updating Firebase Auth profile:', error);
    throw error; // Re-throw to be handled by the calling component
  }
}
