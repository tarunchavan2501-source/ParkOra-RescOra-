import React, { useState } from 'react';
import {
  X,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function AuthModal() {
  const {
    authModalOpen,
    authMode,
    setAuthMode,
    closeAuthModal,
    authPromptReason,
    login,
    signup,
    loginWithGoogle,
    loginDemoUser,
    loading,
  } = useAuth();
  const { t } = useLanguage();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!authModalOpen) return null;

  const isLogin = authMode === 'login';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email || !password) {
      setErrorMessage('Please enter your email and password');
      return;
    }

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        if (!name.trim()) {
          setErrorMessage('Please enter your name');
          return;
        }
        await signup(name.trim(), email, password);
      }
    } catch (err) {
      console.warn('Auth error:', err);
      setErrorMessage(err.message || 'Authentication failed. Please try again.');
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMessage('');
    try {
      await loginWithGoogle();
    } catch (err) {
      console.warn('Google sign-in error:', err);
      setErrorMessage(err.message || 'Google sign-in failed. Please try again.');
    }
  };

  const handleQuickDemo = () => {
    loginDemoUser();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white dark:bg-dark-card border border-slate-200/90 dark:border-dark-border rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150">

        {/* Dismiss Button */}
        <button
          onClick={closeAuthModal}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-dark-bg transition-colors cursor-pointer z-10"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header & Brand */}
        <div className="p-6 pb-2 sm:p-7 sm:pb-3 text-center">
          {/* Logo Badge */}
          <div className="w-12 h-12 rounded-2xl bg-primary text-white mx-auto flex items-center justify-center font-black text-xl shadow-soft mb-3">
            P
          </div>

          <h3 className="font-black text-xl sm:text-2xl text-slate-900 dark:text-white tracking-tight">
            {isLogin
              ? t('auth.login_title', 'Welcome Back')
              : t('auth.signup_title', 'Create Account')}
          </h3>

          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xs mx-auto leading-relaxed">
            {isLogin
              ? t('auth.login_subtitle', 'Sign in to reserve parking bays and access digital passes')
              : t('auth.signup_subtitle', 'Join ParkWise Pune for guaranteed spots and contactless entry')}
          </p>

          {/* Contextual Prompt Banner (if triggered by a protected action) */}
          {authPromptReason && (
            <div className="mt-3.5 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-400 text-left animate-in fade-in duration-150">
              <ShieldCheck className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>
                {authPromptReason === 'reserve'
                  ? t('auth.prompt_reserve', 'Please log in or sign up to reserve a parking bay.')
                  : authPromptReason === 'passes'
                    ? t('auth.prompt_passes', 'Please log in to view your active parking passes.')
                    : t('auth.prompt_profile', 'Please log in to view your account profile.')}
              </span>
            </div>
          )}

          {/* Error Message */}
          {errorMessage && (
            <div className="mt-3 p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/25 flex items-center gap-2 text-xs font-medium text-rose-600 dark:text-rose-400 text-left animate-in fade-in duration-150">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}
        </div>

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="p-6 pt-2 sm:p-7 sm:pt-2 space-y-3.5">

          {/* Full Name Field (Sign Up Only) */}
          {!isLogin && (
            <div>
              <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                {t('auth.name_label', 'Full Name')}
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('auth.name_placeholder', 'e.g. Aarav Sharma')}
                  className="w-full pl-10 pr-4 py-2.5 min-h-[44px] rounded-xl bg-slate-50 dark:bg-dark-bg border border-slate-200 dark:border-dark-border text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
            </div>
          )}

          {/* Email Address */}
          <div>
            <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
              {t('auth.email_label', 'Email Address')}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('auth.email_placeholder', 'name@example.com')}
                className="w-full pl-10 pr-4 py-2.5 min-h-[44px] rounded-xl bg-slate-50 dark:bg-dark-bg border border-slate-200 dark:border-dark-border text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
              {t('auth.password_label', 'Password')}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t('auth.password_placeholder', '••••••••')}
                className="w-full pl-10 pr-10 py-2.5 min-h-[44px] rounded-xl bg-slate-50 dark:bg-dark-bg border border-slate-200 dark:border-dark-border text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 sm:py-2.5 min-h-[44px] px-4 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50 mt-2"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <span>
                  {isLogin
                    ? t('auth.login_btn', 'Log In')
                    : t('auth.signup_btn', 'Create Account')}
                </span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          {/* Divider */}
          <div className="relative my-3 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-dark-border"></div>
            </div>
            <span className="relative px-3 bg-white dark:bg-dark-card text-[11px] text-slate-400 font-medium uppercase tracking-wider">
              {t('auth.or_continue_with', 'or continue with')}
            </span>
          </div>

          {/* Continue with Google Button */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full py-3 sm:py-2.5 min-h-[44px] px-4 rounded-xl bg-white dark:bg-dark-bg hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs sm:text-sm flex items-center justify-center gap-2.5 border border-slate-200 dark:border-dark-border shadow-2xs transition-all cursor-pointer disabled:opacity-50"
          >
            {/* Google SVG Icon */}
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.26v3.15C3.25 21.36 7.33 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.26C.46 8.17 0 9.99 0 12s.46 3.83 1.26 5.42l4.02-3.15z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.25 2.64 1.26 6.58l4.02 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
              />
            </svg>
            <span>{t('auth.google_btn', 'Continue with Google')}</span>
          </button>

          {/* 1-Click Fast Demo Login for Judges & Evaluators */}
          <div className="pt-1">
            <button
              type="button"
              onClick={handleQuickDemo}
              className="w-full py-2.5 sm:py-2 min-h-[42px] px-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-800 dark:text-amber-300 font-bold text-xs flex items-center justify-center gap-1.5 border border-amber-500/30 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>{t('auth.demo_quick_fill', '⚡ 1-Click Demo Login')}</span>
              <span className="text-[10px] opacity-75 font-normal">
                ({t('auth.demo_driver', 'Aarav Sharma')})
              </span>
            </button>
          </div>

          {/* Toggle Login / Sign Up */}
          <div className="pt-2 text-center text-xs text-slate-500 dark:text-slate-400">
            <span>
              {isLogin
                ? t('auth.no_account', "Don't have an account?")
                : t('auth.have_account', 'Already have an account?')}
            </span>{' '}
            <button
              type="button"
              onClick={() => {
                setErrorMessage('');
                setAuthMode(isLogin ? 'signup' : 'login');
              }}
              className="text-primary font-bold hover:underline cursor-pointer ml-1"
            >
              {isLogin
                ? t('auth.switch_signup', 'Sign Up')
                : t('auth.switch_login', 'Log In')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

