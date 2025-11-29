import { initializeApp, getApps, getApp } from 'firebase/app';
import type { FirebaseApp } from 'firebase/app';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import type { Auth, UserCredential } from 'firebase/auth';
import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
} from 'firebase/storage';
import type { FirebaseStorage } from 'firebase/storage';

// Firebase configuration from Vite environment variables
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Check if Firebase config is properly set
const isFirebaseConfigured = () => {
  return (
    firebaseConfig.apiKey &&
    firebaseConfig.apiKey !== '' &&
    firebaseConfig.projectId &&
    firebaseConfig.projectId !== ''
  );
};

// Initialize Firebase app (only once)
let app: FirebaseApp;
if (!getApps().length) {
  if (isFirebaseConfigured()) {
    app = initializeApp(firebaseConfig);
  } else {
    console.warn(
      'Firebase is not configured. Please set environment variables in .env file.'
    );
    // Create a dummy app for development without Firebase
    app = {} as FirebaseApp;
  }
} else {
  app = getApp();
}

// Initialize Firebase services
export const auth: Auth = isFirebaseConfigured() ? getAuth(app) : ({} as Auth);
export const storage: FirebaseStorage = isFirebaseConfigured()
  ? getStorage(app)
  : ({} as FirebaseStorage);

/**
 * Upload an image file to Firebase Storage for a specific user
 * 
 * @param userId - The user's unique ID
 * @param file - The image file to upload
 * @returns Promise with the public download URL
 */
export async function uploadImageForUser(
  userId: string,
  file: File
): Promise<string> {
  if (!isFirebaseConfigured()) {
    throw new Error('Firebase is not configured. Cannot upload image.');
  }

  try {
    const timestamp = Date.now();
    const fileName = `${timestamp}-${file.name}`;
    const storagePath = `users/${userId}/uploads/${fileName}`;

    // Create a reference to the storage location
    const storageRef = ref(storage, storagePath);

    // Upload the file
    const snapshot = await uploadBytes(storageRef, file);

    // Get the download URL
    const downloadURL = await getDownloadURL(snapshot.ref);

    return downloadURL;
  } catch (error) {
    console.error('Error uploading image:', error);
    throw new Error('Failed to upload image to Firebase Storage.');
  }
}

/**
 * Sign up a new user with email and password
 * 
 * @param email - User's email address
 * @param password - User's password
 * @returns Promise with UserCredential
 */
export async function signupWithEmail(
  email: string,
  password: string
): Promise<UserCredential> {
  if (!isFirebaseConfigured()) {
    throw new Error('Firebase is not configured. Cannot sign up.');
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    return userCredential;
  } catch (error) {
    console.error('Error signing up:', error);
    if (error instanceof Error) {
      throw new Error(`Sign up failed: ${error.message}`);
    }
    throw new Error('Failed to sign up. Please try again.');
  }
}

/**
 * Log in an existing user with email and password
 * 
 * @param email - User's email address
 * @param password - User's password
 * @returns Promise with UserCredential
 */
export async function loginWithEmail(
  email: string,
  password: string
): Promise<UserCredential> {
  if (!isFirebaseConfigured()) {
    throw new Error('Firebase is not configured. Cannot log in.');
  }

  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    return userCredential;
  } catch (error) {
    console.error('Error logging in:', error);
    if (error instanceof Error) {
      throw new Error(`Login failed: ${error.message}`);
    }
    throw new Error('Failed to log in. Please try again.');
  }
}

/**
 * Log out the currently authenticated user
 * 
 * @returns Promise that resolves when logout is complete
 */
export async function logout(): Promise<void> {
  if (!isFirebaseConfigured()) {
    throw new Error('Firebase is not configured. Cannot log out.');
  }

  try {
    await signOut(auth);
  } catch (error) {
    console.error('Error logging out:', error);
    throw new Error('Failed to log out. Please try again.');
  }
}

// Legacy exports for backward compatibility
export { uploadImageForUser as uploadImage };

export default app;
