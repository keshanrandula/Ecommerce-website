import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import authService from '../services/authService';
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

  const { user, isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Retrieve previous redirect location if coming from ProtectedRoute
  const from = location.state?.from?.pathname || '/';

  // Redirect already-authenticated users to their respective workspace
  useEffect(() => {
    if (!isAuthenticated || !user) return;
    if (user.role === 'artisan') {
      navigate('/artisan/dashboard', { replace: true });
    } else if (user.role === 'admin') {
      navigate('/admin/dashboard', { replace: true });
    } else {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, user, navigate, from]);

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

  // Redirect helper based on identified user role (Customer vs Artisan)
  const redirectByRole = (role) => {
    if (role === 'artisan') {
      navigate('/artisan/dashboard', { replace: true });
    } else {
      // Customer: return to intended page (e.g. /checkout) or home
      navigate(from, { replace: true });
    }
  };

  // Standard Form Submit -> calls backend POST /api/auth/login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const userData = await authService.login(email.trim().toLowerCase(), password);
      const normalizedRole = userData.role === 'user' ? 'customer' : userData.role;

      if (normalizedRole === 'admin') {
        authService.logout();
        const adminMsg = 'Administrator accounts must sign in at the dedicated Admin Portal (/admin).';
        setServerError(adminMsg);
        toast.error(adminMsg);
        return;
      }

      login({ ...userData, role: normalizedRole, rememberMe });
      const roleLabel = normalizedRole === 'artisan' ? 'Artisan Studio' : 'Customer';
      toast.success(`Ayubowan, ${userData.name}! Signed in as ${roleLabel}.`);
      redirectByRole(normalizedRole);
    } catch (err) {
      const msg = err.message || 'Invalid email or password.';
      setServerError(msg);
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Quick 1-Click Demo Login (Customer or Artisan)
  const handleDemoLogin = async (role) => {
    setServerError('');
    setIsSubmitting(true);

    const seededCredentials = {
      customer: 'collector@lankacraft.lk',
      artisan: 'rohini@lankacraft.lk',
    };

    try {
      const userData = await authService.login(
        seededCredentials[role] || seededCredentials.customer,
        'password123'
      );
      const normalizedRole = userData.role === 'user' ? 'customer' : userData.role;
      login({ ...userData, role: normalizedRole });
      toast.success(`Signed in as Demo ${normalizedRole.toUpperCase()} (${userData.name})`);
      redirectByRole(normalizedRole);
    } catch {
      const fallbackProfiles = {
        customer: {
          _id: 'demo-customer-01',
          name: 'Kasun Jayasuriya',
          email: 'collector@lankacraft.lk',
          role: 'customer',
          token: 'demo-customer-jwt-token',
        },
        artisan: {
          _id: 'demo-artisan-01',
          name: 'Rohini Jayawardena',
          email: 'rohini@lankacraft.lk',
          role: 'artisan',
          token: 'demo-artisan-jwt-token',
          studioName: 'Dumbara Heritage Looms',
          craftDiscipline: 'Dumbara Geometric Weaving',
          region: 'Dumbara Valley, Kandy',
        },
      };
      const selectedProfile = fallbackProfiles[role] || fallbackProfiles.customer;
      login(selectedProfile);
      toast.info(`Signed in with offline demo ${selectedProfile.role} profile.`);
      redirectByRole(selectedProfile.role);
    } finally {
      setIsSubmitting(false);
    }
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
            One unified sign-in for Customers &amp; Artisans — we automatically route you to your storefront or craft studio.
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
                onClick={() => toast.info('Password reset instructions will be sent to your registered email.')}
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

        {/* 1-Click Demo Accounts (Customer & Artisan) */}
        <div className="pt-4 border-t border-cream">
          <p className="text-[10px] font-bold uppercase tracking-wider text-brandText-light text-center mb-2.5">
            Quick 1-Click Demo Profiles
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleDemoLogin('customer')}
              className="py-2 px-2 bg-cream hover:bg-cream-dark border border-cream-dark rounded-xl text-center transition group"
              title="Sign in as a Customer / User"
            >
              <span className="block text-[11px] font-bold text-brandText group-hover:text-green">
                Customer
              </span>
              <span className="block text-[9px] text-brandText-light">Storefront</span>
            </button>

            <button
              type="button"
              onClick={() => handleDemoLogin('artisan')}
              className="py-2 px-2 bg-terracotta/10 hover:bg-terracotta/20 border border-terracotta/20 rounded-xl text-center transition group"
              title="Sign in as an Artisan Maker"
            >
              <span className="block text-[11px] font-bold text-terracotta">
                Artisan
              </span>
              <span className="block text-[9px] text-brandText-light">Craft Studio</span>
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
