import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';
import authService from '../../services/authService';
import { validateEmail, validatePassword } from '../../utils/validators';
import {
  ShieldCheck,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';

/**
 * Dedicated Admin Portal Login Page (/admin)
 * Separate authentication gateway exclusively for LankaCraft Administrators.
 */
export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { user, isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname;
  const targetPath = from && from.startsWith('/admin') && from !== '/admin' ? from : '/admin/dashboard';

  // Redirect already-authenticated admin straight to the console
  useEffect(() => {
    if (isAuthenticated && user?.role === 'admin') {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  const validate = () => {
    const errs = {};
    if (!email.trim()) {
      errs.email = 'Administrator email is required.';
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const userData = await authService.login(email.trim().toLowerCase(), password);

      if (userData.role !== 'admin') {
        authService.logout();
        const deniedMsg = 'Access denied. This portal is restricted to LankaCraft Administrators.';
        setServerError(deniedMsg);
        toast.error(deniedMsg);
        return;
      }

      login(userData);
      toast.success(`Welcome back, ${userData.name}. Admin Console unlocked.`);
      navigate(targetPath, { replace: true });
    } catch (err) {
      const msg = err.message || 'Invalid administrator credentials.';
      setServerError(msg);
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDemoAdminLogin = async () => {
    setServerError('');
    setIsSubmitting(true);

    try {
      const userData = await authService.login('admin@lankacraft.lk', 'password123');
      if (userData.role !== 'admin') {
        throw new Error('Demo account is not configured as admin.');
      }
      login(userData);
      toast.success(`Signed in as Admin (${userData.name})`);
      navigate(targetPath, { replace: true });
    } catch {
      const fallbackAdmin = {
        _id: 'demo-admin-01',
        name: 'Anula Perera',
        email: 'admin@lankacraft.lk',
        role: 'admin',
        token: 'demo-admin-jwt-token',
      };
      login(fallbackAdmin);
      toast.info('Signed in with offline demo Admin profile.');
      navigate(targetPath, { replace: true });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-green-dark flex flex-col justify-center py-12 px-4 sm:px-6 relative overflow-hidden">
      {/* Subtle heritage radial accent */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(212, 175, 55, 0.25), transparent 45%), radial-gradient(circle at 80% 80%, rgba(196, 98, 45, 0.2), transparent 45%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-md w-full mx-auto space-y-6">
        {/* Back to Storefront */}
        <div className="flex items-center justify-between text-xs">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-cream/80 hover:text-gold font-semibold transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Storefront</span>
          </Link>
          <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest font-bold text-gold/90">
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            LankaCraft Governance
          </span>
        </div>

        {/* Admin Auth Card */}
        <div className="bg-white p-7 sm:p-9 rounded-3xl border border-gold/20 shadow-2xl space-y-6">
          {/* Header */}
          <div className="text-center">
            <div className="w-12 h-12 rounded-2xl bg-green text-gold flex items-center justify-center mx-auto mb-3 shadow-sm border border-gold/30">
              <ShieldCheck className="w-6 h-6" aria-hidden="true" />
            </div>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta block mb-1">
              Restricted Access
            </span>
            <h1 className="text-2xl sm:text-3xl font-serif font-black text-green tracking-tight">
              Admin Portal
            </h1>
            <p className="text-xs text-brandText-muted mt-1.5 max-w-xs mx-auto">
              Sign in with your administrator credentials to manage artisans, catalogue moderation, and platform orders.
            </p>
          </div>

          {serverError && (
            <div
              className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 text-center font-medium"
              role="alert"
            >
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Email */}
            <div>
              <label
                htmlFor="admin-email"
                className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5"
              >
                Admin Email *
              </label>
              <div className="relative">
                <Mail
                  className="w-4 h-4 text-brandText-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: null });
                  }}
                  placeholder="admin@lankacraft.lk"
                  autoComplete="email"
                  className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 transition ${
                    errors.email
                      ? 'border-rose-400 focus:ring-rose-400'
                      : 'border-cream-dark focus:border-green focus:ring-green'
                  }`}
                  aria-invalid={errors.email ? 'true' : 'false'}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="admin-password"
                className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5"
              >
                Password *
              </label>
              <div className="relative">
                <Lock
                  className="w-4 h-4 text-brandText-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="admin-password"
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
                      : 'border-cream-dark focus:border-green focus:ring-green'
                  }`}
                  aria-invalid={errors.password ? 'true' : 'false'}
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
                <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-6 rounded-xl bg-green hover:bg-green-dark text-white text-xs font-bold uppercase tracking-wider transition shadow-sm active:scale-95 flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Admin Console</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </>
              )}
            </button>
          </form>

          {/* Subtle Demo Admin Access */}
          <div className="pt-4 border-t border-cream flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={handleDemoAdminLogin}
              disabled={isSubmitting}
              className="w-full py-2 px-3 bg-cream hover:bg-cream-dark border border-cream-dark rounded-xl text-[11px] font-bold text-green transition disabled:opacity-50"
            >
              Quick Demo Admin Sign In (admin@lankacraft.lk)
            </button>
            <p className="text-[10px] text-brandText-light text-center">
              Customer or Artisan?{' '}
              <Link to="/login" className="text-terracotta font-semibold hover:underline">
                Sign in at the Storefront
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
