import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validatePassword } from '../utils/validators';
import { Sparkles, Eye, EyeOff, Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';

/**
 * Login Page Component
 * Features:
 * - Brand-aligned Sri Lankan boutique aesthetic
 * - Form validation (Email & Password min length)
 * - Show/Hide password toggle
 * - Role-based redirection after login (Customer -> previous page or '/', Artisan -> '/artisan/dashboard', Admin -> '/admin/dashboard')
 * - 1-Click Demo Accounts for rapid testing and evaluation
 */
export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Retrieve previous redirect location if coming from ProtectedRoute
  const from = location.state?.from?.pathname || '/';

  // Form Validation
  const validate = () => {
    const errs = {};
    if (!email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!validateEmail(email)) {
      errs.email = 'Please enter a valid email address.';
    }

    if (!password) {
      errs.password = 'Password is required.';
    } else if (!validatePassword(password)) {
      errs.password = 'Password must be at least 6 characters.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Redirect helper based on user role
  const redirectByRole = (role) => {
    if (role === 'artisan') {
      navigate('/artisan/dashboard', { replace: true });
    } else if (role === 'admin') {
      navigate('/admin/dashboard', { replace: true });
    } else {
      // Customer: return to intended page (e.g. /checkout) or home
      navigate(from, { replace: true });
    }
  };

  // Standard Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError('');

    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      // Mock login: infer role from email or default to customer
      const lowerEmail = email.toLowerCase().trim();
      let detectedRole = 'customer';
      let displayName = email.split('@')[0];

      if (lowerEmail.includes('artisan') || lowerEmail.includes('maker')) {
        detectedRole = 'artisan';
        displayName = 'Sunil Fernando';
      } else if (lowerEmail.includes('admin')) {
        detectedRole = 'admin';
        displayName = 'Guild Administrator';
      } else {
        detectedRole = 'customer';
        displayName = displayName.charAt(0).toUpperCase() + displayName.slice(1);
      }

      const userData = {
        _id: `user-${Date.now()}`,
        name: displayName,
        email: lowerEmail,
        role: detectedRole,
        token: `mock-jwt-token-${Date.now()}`,
        rememberMe,
      };

      login(userData);
      setIsSubmitting(false);
      redirectByRole(detectedRole);
    }, 600);
  };

  // Quick 1-Click Demo Login
  const handleDemoLogin = (role) => {
    setServerError('');
    setIsSubmitting(true);

    const demoProfiles = {
      customer: {
        _id: 'demo-customer-01',
        name: 'Kasun Jayasuriya',
        email: 'collector@lankacraft.lk',
        role: 'customer',
        token: 'demo-customer-jwt-token',
      },
      artisan: {
        _id: 'demo-artisan-01',
        name: 'Sunil Fernando',
        email: 'artisan@lankacraft.lk',
        role: 'artisan',
        token: 'demo-artisan-jwt-token',
        craft: 'Traditional Dumbara Weaving',
        region: 'Kandy Heritage Valley',
      },
      admin: {
        _id: 'demo-admin-01',
        name: 'Anula Perera',
        email: 'admin@lankacraft.lk',
        role: 'admin',
        token: 'demo-admin-jwt-token',
      },
    };

    const selectedProfile = demoProfiles[role] || demoProfiles.customer;

    setTimeout(() => {
      login(selectedProfile);
      setIsSubmitting(false);
      redirectByRole(selectedProfile.role);
    }, 400);
  };

  return (
    <div className="py-16 max-w-md mx-auto px-4 sm:px-6">
      <div className="bg-white p-7 sm:p-9 rounded-3xl border border-cream-dark shadow-sm space-y-6">
        {/* Header Emblem */}
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-green text-gold flex items-center justify-center mx-auto mb-3 shadow-sm border border-gold/20">
            <Sparkles className="w-6 h-6" aria-hidden="true" />
          </div>
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta block mb-1">
            Ayubowan! Welcome Back
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-green tracking-tight">
            Sign In to LankaCraft
          </h1>
          <p className="text-xs text-brandText-muted mt-1.5 max-w-xs mx-auto">
            Access your island craft studio, saved wishlist, and verified heritage orders
          </p>
        </div>

        {/* Server / General Error Notice */}
        {serverError && (
          <div
            className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 text-center font-medium"
            role="alert"
          >
            {serverError}
          </div>
        )}

        {/* Credentials Form */}
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Email Address */}
          <div>
            <label
              htmlFor="login-email"
              className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5"
            >
              Email Address *
            </label>
            <div className="relative">
              <Mail
                className="w-4 h-4 text-brandText-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: null });
                }}
                placeholder="e.g. kasun@example.com"
                autoComplete="email"
                className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 transition ${
                  errors.email
                    ? 'border-rose-400 focus:ring-rose-400'
                    : 'border-cream-dark focus:border-terracotta focus:ring-terracotta'
                }`}
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'login-email-error' : undefined}
              />
            </div>
            {errors.email && (
              <p id="login-email-error" className="mt-1 text-[11px] text-rose-600 font-medium">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="login-password"
                className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted"
              >
                Password *
              </label>
              <button
                type="button"
                onClick={() => alert('Password reset link will be sent to your registered email.')}
                className="text-[11px] font-semibold text-terracotta hover:underline"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <Lock
                className="w-4 h-4 text-brandText-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors({ ...errors, password: null });
                }}
                placeholder="••••••••"
                autoComplete="current-password"
                className={`w-full pl-10 pr-10 py-2.5 rounded-xl border bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 transition ${
                  errors.password
                    ? 'border-rose-400 focus:ring-rose-400'
                    : 'border-cream-dark focus:border-terracotta focus:ring-terracotta'
                }`}
                aria-invalid={errors.password ? 'true' : 'false'}
                aria-describedby={errors.password ? 'login-password-error' : undefined}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-brandText-light hover:text-brandText p-1 focus:outline-none"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
            {errors.password && (
              <p id="login-password-error" className="mt-1 text-[11px] text-rose-600 font-medium">
                {errors.password}
              </p>
            )}
          </div>

          {/* Remember Me Checkbox */}
          <div className="flex items-center gap-2 pt-1">
            <input
              id="remember-me"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded text-terracotta border-cream-dark focus:ring-terracotta accent-terracotta cursor-pointer"
            />
            <label htmlFor="remember-me" className="text-xs text-brandText-muted cursor-pointer select-none">
              Keep me signed in on this device
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 px-6 rounded-xl bg-green hover:bg-green-dark text-white text-xs font-bold uppercase tracking-wider transition shadow-sm active:scale-95 flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Authenticating...</span>
              </>
            ) : (
              <>
                <span>Sign In to Account</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </>
            )}
          </button>
        </form>

        {/* 1-Click Demo Accounts */}
        <div className="pt-4 border-t border-cream">
          <p className="text-[10px] font-bold uppercase tracking-wider text-brandText-light text-center mb-2.5">
            Quick 1-Click Demo Profiles
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleDemoLogin('customer')}
              className="py-2 px-1.5 bg-cream hover:bg-cream-dark border border-cream-dark rounded-xl text-center transition group"
              title="Sign in as a Customer / Collector"
            >
              <span className="block text-[11px] font-bold text-brandText group-hover:text-green">
                Shopper
              </span>
              <span className="block text-[9px] text-brandText-light">Collector</span>
            </button>

            <button
              type="button"
              onClick={() => handleDemoLogin('artisan')}
              className="py-2 px-1.5 bg-terracotta/10 hover:bg-terracotta/20 border border-terracotta/20 rounded-xl text-center transition group"
              title="Sign in as an Artisan Maker"
            >
              <span className="block text-[11px] font-bold text-terracotta">
                Artisan
              </span>
              <span className="block text-[9px] text-brandText-light">Studio</span>
            </button>

            <button
              type="button"
              onClick={() => handleDemoLogin('admin')}
              className="py-2 px-1.5 bg-green/10 hover:bg-green/20 border border-green/20 rounded-xl text-center transition group"
              title="Sign in as Platform Admin"
            >
              <span className="block text-[11px] font-bold text-green">
                Admin
              </span>
              <span className="block text-[9px] text-brandText-light">Console</span>
            </button>
          </div>
        </div>

        {/* Switch to Register */}
        <div className="text-center pt-2">
          <p className="text-xs text-brandText-muted">
            New to the LankaCraft Guild?{' '}
            <Link
              to="/register"
              className="font-bold text-terracotta hover:underline ml-1"
            >
              Join as a Collector or Artisan
            </Link>
          </p>
        </div>

        {/* Ethical Guarantee Pill */}
        <div className="pt-3 border-t border-cream flex items-center justify-center gap-1.5 text-[10px] text-brandText-muted text-center">
          <ShieldCheck className="w-3.5 h-3.5 text-green shrink-0" aria-hidden="true" />
          <span>Verified direct fair-trade remittance system</span>
        </div>
      </div>
    </div>
  );
}
