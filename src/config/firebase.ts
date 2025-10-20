import { initializeApp } from 'firebase/app'
import { getAnalytics, Analytics } from 'firebase/analytics'

/**
 * Firebase configuration object
 * Contains all necessary credentials for Firebase services
 * Uses environment variables from .env file
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

/**
 * Initialize Firebase app with configuration
 */
export const app = initializeApp(firebaseConfig)

/**
 * Initialize Firebase Analytics
 * Only available in browser environment
 */
export const analytics: Analytics | null =
  typeof window !== 'undefined' ? getAnalytics(app) : null

/**
 * Additional Firebase services can be initialized here as needed:
 * - import { getAuth } from 'firebase/auth'
 * - import { getFirestore } from 'firebase/firestore'
 * - import { getStorage } from 'firebase/storage'
 */

