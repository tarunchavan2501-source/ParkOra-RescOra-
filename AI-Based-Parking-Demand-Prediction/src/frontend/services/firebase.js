/**
 * Firebase Authentication Service
 * 
 * Provides live Firebase Auth if configured via VITE_FIREBASE_* environment variables,
 * or allows seamless demo/mock fallback for hackathon presentations.
 */

let firebaseApp = null;
let firebaseAuth = null;
let googleAuthProvider = null;

export const isFirebaseConfigured = () => {
  return Boolean(
    import.meta.env.VITE_FIREBASE_API_KEY &&
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN
  );
};

export async function getFirebaseAuth() {
  if (!isFirebaseConfigured()) return null;
  if (firebaseAuth) return { auth: firebaseAuth, provider: googleAuthProvider };

  try {
    const { initializeApp } = await import('firebase/app');
    const { getAuth, GoogleAuthProvider } = await import('firebase/auth');

    const firebaseConfig = {
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID,
    };

    firebaseApp = initializeApp(firebaseConfig);
    firebaseAuth = getAuth(firebaseApp);
    googleAuthProvider = new GoogleAuthProvider();
    return { auth: firebaseAuth, provider: googleAuthProvider };
  } catch (err) {
    console.warn('Firebase init skipped or unavailable, using demo mock mode:', err);
    return null;
  }
}

