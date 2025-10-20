import { initializeApp } from 'firebase/app'
import { getAnalytics, Analytics } from 'firebase/analytics'

/**
 * Firebase configuration object
 * Contains all necessary credentials for Firebase services
 */
const firebaseConfig = {
  apiKey: 'AIzaSyBCYKTzjszlgtJ6ZPQcvRXwm_EF5YLZUXw',
  authDomain: 'qatm5-landing-page.firebaseapp.com',
  projectId: 'qatm5-landing-page',
  storageBucket: 'qatm5-landing-page.firebasestorage.app',
  messagingSenderId: '4358117791',
  appId: '1:4358117791:web:2519e4d88ae86d6d1f45aa',
  measurementId: 'G-HKZTRKHHBZ',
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

