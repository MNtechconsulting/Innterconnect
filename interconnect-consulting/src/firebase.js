import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getAnalytics, logEvent } from 'firebase/analytics'

// ─── Firebase config ────────────────────────────────────────────────────────
// 1. Go to https://console.firebase.google.com
// 2. Create a project → Add a web app
// 3. Copy the firebaseConfig object values below
// 4. In the console: enable Authentication → Google sign-in
// 5. Enable Firestore Database (start in production mode)
// 6. Enable Google Analytics when prompted during project creation
const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:             import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId:     import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}
// ────────────────────────────────────────────────────────────────────────────

const app = initializeApp(firebaseConfig)

export const auth      = getAuth(app)
export const db        = getFirestore(app)
export const analytics = getAnalytics(app)
export const googleProvider = new GoogleAuthProvider()

// Helper to log analytics events cleanly
export const track = (eventName, params = {}) => {
  logEvent(analytics, eventName, params)
}
