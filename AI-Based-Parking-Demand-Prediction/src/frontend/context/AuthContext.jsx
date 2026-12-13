import React, { createContext, useContext, useState, useEffect } from 'react';
import { getFirebaseAuth, isFirebaseConfigured } from '../services/firebase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('parkwise_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [authPromptReason, setAuthPromptReason] = useState('');
  const [authSuccessCallback, setAuthSuccessCallback] = useState(null);

  // Sync session with live Firebase if configured
  useEffect(() => {
    let unsubscribe = null;
    if (isFirebaseConfigured()) {
      getFirebaseAuth().then((fb) => {
        if (!fb) return;
        import('firebase/auth').then(({ onAuthStateChanged }) => {
          unsubscribe = onAuthStateChanged(fb.auth, (fbUser) => {
            if (fbUser) {
              const u = {
                uid: fbUser.uid,
                name: fbUser.displayName || fbUser.email?.split('@')[0] || 'ParkWise User',
                email: fbUser.email,
                photoURL: fbUser.photoURL,
                provider: fbUser.providerData?.[0]?.providerId || 'password',
              };
              setUser(u);
              try {
                localStorage.setItem('parkwise_user', JSON.stringify(u));
              } catch (e) {}
            }
          });
        });
      });
    }
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const openAuthModal = (mode = 'login', reason = '', callback = null) => {
    setAuthMode(mode);
    setAuthPromptReason(reason);
    setAuthSuccessCallback(() => (typeof callback === 'function' ? callback : null));
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setAuthModalOpen(false);
    setAuthPromptReason('');
    setAuthSuccessCallback(null);
  };

  const handlePostAuthSuccess = (authenticatedUser) => {
    setUser(authenticatedUser);
    try {
      localStorage.setItem('parkwise_user', JSON.stringify(authenticatedUser));
    } catch (e) {}
    setAuthModalOpen(false);

    if (authSuccessCallback) {
      const cb = authSuccessCallback;
      setAuthSuccessCallback(null);
      setTimeout(() => {
        cb(authenticatedUser);
      }, 100);
    }
  };

  const login = async (email, password) => {
    setLoading(true);
    try {
      if (isFirebaseConfigured()) {
        const fb = await getFirebaseAuth();
        if (fb) {
          const { signInWithEmailAndPassword } = await import('firebase/auth');
          const res = await signInWithEmailAndPassword(fb.auth, email, password);
          const u = {
            uid: res.user.uid,
            name: res.user.displayName || email.split('@')[0],
            email: res.user.email,
            photoURL: res.user.photoURL,
            provider: 'password',
          };
          handlePostAuthSuccess(u);
          setLoading(false);
          return { success: true, user: u };
        }
      }

      // Demo/Mock Fallback
      await new Promise((r) => setTimeout(r, 450));
      const u = {
        uid: 'usr_' + Math.floor(100000 + Math.random() * 900000),
        name: email.split('@')[0].replace('.', ' '),
        email: email,
        photoURL: null,
        provider: 'password',
      };
      handlePostAuthSuccess(u);
      setLoading(false);
      return { success: true, user: u };
    } catch (error) {
      setLoading(false);
      console.warn('Login error:', error);
      throw error;
    }
  };

  const signup = async (name, email, password) => {
    setLoading(true);
    try {
      if (isFirebaseConfigured()) {
        const fb = await getFirebaseAuth();
        if (fb) {
          const { createUserWithEmailAndPassword, updateProfile } = await import('firebase/auth');
          const res = await createUserWithEmailAndPassword(fb.auth, email, password);
          if (name && res.user) {
            await updateProfile(res.user, { displayName: name });
          }
          const u = {
            uid: res.user.uid,
            name: name || res.user.displayName || email.split('@')[0],
            email: res.user.email,
            photoURL: res.user.photoURL,
            provider: 'password',
          };
          handlePostAuthSuccess(u);
          setLoading(false);
          return { success: true, user: u };
        }
      }

      // Demo/Mock Fallback
      await new Promise((r) => setTimeout(r, 500));
      const u = {
        uid: 'usr_' + Math.floor(100000 + Math.random() * 900000),
        name: name || email.split('@')[0],
        email: email,
        photoURL: null,
        provider: 'password',
      };
      handlePostAuthSuccess(u);
      setLoading(false);
      return { success: true, user: u };
    } catch (error) {
      setLoading(false);
      console.warn('Signup error:', error);
      throw error;
    }
  };

  const loginWithGoogle = async () => {
    setLoading(true);
    try {
      if (isFirebaseConfigured()) {
        const fb = await getFirebaseAuth();
        if (fb) {
          const { signInWithPopup } = await import('firebase/auth');
          const res = await signInWithPopup(fb.auth, fb.provider);
          const u = {
            uid: res.user.uid,
            name: res.user.displayName || 'Google User',
            email: res.user.email,
            photoURL: res.user.photoURL,
            provider: 'google.com',
          };
          handlePostAuthSuccess(u);
          setLoading(false);
          return { success: true, user: u };
        }
      }

      // Demo Google Sign-In Simulation
      await new Promise((r) => setTimeout(r, 600));
      const u = {
        uid: 'goog_' + Math.floor(100000 + Math.random() * 900000),
        name: 'Aarav Sharma',
        email: 'aarav.sharma@gmail.com',
        photoURL: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
        provider: 'google.com',
      };
      handlePostAuthSuccess(u);
      setLoading(false);
      return { success: true, user: u };
    } catch (error) {
      setLoading(false);
      console.warn('Google sign-in error:', error);
      throw error;
    }
  };

  const loginDemoUser = () => {
    const demoUser = {
      uid: 'usr_demo_pune',
      name: 'Aarav Sharma',
      email: 'aarav.sharma@pune.gov.in',
      photoURL: null,
      provider: 'demo',
    };
    handlePostAuthSuccess(demoUser);
  };

  const logout = async () => {
    try {
      if (isFirebaseConfigured()) {
        const fb = await getFirebaseAuth();
        if (fb) {
          const { signOut } = await import('firebase/auth');
          await signOut(fb.auth);
        }
      }
    } catch (e) {}

    setUser(null);
    try {
      localStorage.removeItem('parkwise_user');
    } catch (e) {}
  };

  /**
   * Protected Action Interceptor:
   * If authenticated -> execute action immediately.
   * If guest -> open AuthModal with reason and execute action post-login.
   */
  const requireAuth = (actionCallback, reason = '') => {
    if (user) {
      actionCallback();
    } else {
      openAuthModal('login', reason, actionCallback);
    }
  };

  const value = {
    user,
    isAuthenticated: Boolean(user),
    loading,
    authModalOpen,
    authMode,
    authPromptReason,
    setAuthMode,
    openAuthModal,
    closeAuthModal,
    login,
    signup,
    loginWithGoogle,
    loginDemoUser,
    logout,
    requireAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

