import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import authService from '../services/authService';
import {
  validateEmail,
  validatePassword,
  validateRequired,
  validatePhone,
} from '../utils/validators';
import {
  Sparkles,
  ShoppingBag,
  Hammer,
  Eye,
  EyeOff,
  User,
  Mail,
  Phone,
  Lock,
  Building,
  MapPin,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

/**
 * Register Page Component
 * Features:
 * - Dynamic Role Selection: 'customer' (Collector) vs. 'artisan' (Maker)
 * - Contextual Artisan Workshop fields (Studio Name, Craft Discipline, Region)
 * - Rigorous form validation (Email, Phone, Password strength, Password match, Terms)
 * - Seamless AuthContext integration with mock account creation
 * - Immediate role-based redirection ('artisan' -> /artisan/dashboard, 'customer' -> /)
 */
export default function Register() {
  const [role, setRole] = useState('customer'); // 'customer' | 'artisan' | 'admin'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    adminPasskey: '',
    studioName: '',
    craftDiscipline: 'Dumbara Weaving & Textiles',
    region: 'Central Province (Kandy)',
    agreeTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  // Field change handler
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    // Clear field-level error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  // Form Validation
  const validate = () => {
    const errs = {};

    if (!validateRequired(formData.name)) {
      errs.name = 'Full name is required.';
    } else if (formData.name.trim().length < 2) {
      errs.name = 'Name must be at least 2 characters.';
    }

    if (!formData.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!validateEmail(formData.email)) {
      errs.email = 'Please provide a valid email address.';
    }

    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required.';
    } else if (!validatePhone(formData.phone)) {
      errs.phone = 'Please provide a valid phone number (min 9 digits).';
    }

    if (!formData.password) {
      errs.password = 'Password is required.';
    } else if (!validatePassword(formData.password)) {
      errs.password = 'Password must be at least 6 characters.';
    }

    if (!formData.confirmPassword) {
      errs.confirmPassword = 'Please confirm your password.';
    } else if (formData.password !== formData.confirmPassword) {
      errs.confirmPassword = 'Passwords do not match.';
    }

    // Artisan-specific validation
    if (role === 'artisan') {
      if (!validateRequired(formData.studioName)) {
        errs.studioName = 'Studio or cooperative name is required.';
      }
      if (!validateRequired(formData.craftDiscipline)) {
        errs.craftDiscipline = 'Please select a primary craft discipline.';
      }
    }

    // Admin-specific validation
    if (role === 'admin') {
      if (!validateRequired(formData.adminPasskey)) {
        errs.adminPasskey = 'Admin invite passkey is required.';
      }
    }

    if (!formData.agreeTerms) {
      errs.agreeTerms = 'You must agree to the Terms of Service & Ethical Heritage Pledge.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Submit Handler -> calls backend POST /api/auth/register
  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        password: formData.password,
        role,
        adminPasskey: role === 'admin' ? formData.adminPasskey.trim() : undefined,
        studioName: role === 'artisan' ? formData.studioName.trim() : undefined,
        craftDiscipline: role === 'artisan' ? formData.craftDiscipline : undefined,
        region: role === 'artisan' ? formData.region : undefined,
      };

      const registeredUser = await authService.register(payload);
      register(registeredUser);

      if (registeredUser.role === 'artisan') {
        toast.success(`Ayubowan ${registeredUser.name}! Your Artisan Studio is ready.`);
        navigate('/artisan/dashboard', { replace: true });
      } else if (registeredUser.role === 'admin') {
        toast.success(`Welcome ${registeredUser.name}! Admin Governance Console is ready.`);
        navigate('/admin/dashboard', { replace: true });
      } else {
        toast.success(`Welcome to LankaCraft, ${registeredUser.name}!`);
        navigate('/', { replace: true });
      }
    } catch (err) {
      const msg = err.message || 'Could not complete registration. Please try again.';
      setServerError(msg);
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-14 max-w-xl mx-auto px-4 sm:px-6">
      <div className="bg-white p-7 sm:p-10 rounded-3xl border border-cream-dark shadow-sm space-y-7">
        {/* Header */}
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-green text-gold flex items-center justify-center mx-auto mb-3 shadow-sm border border-gold/20">
            <Sparkles className="w-6 h-6" aria-hidden="true" />
          </div>
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta block mb-1">
            Join the Guild
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-green tracking-tight">
            Create Your Account
          </h1>
          <p className="text-xs text-brandText-muted mt-1.5 max-w-sm mx-auto">
            Become part of Sri Lanka&apos;s premier fair-trade handmade craft ecosystem
          </p>
        </div>

        {/* ROLE SELECTION TABS */}
        <div className="space-y-2">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted text-center">
            Select Your Account Type *
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-1.5 bg-cream rounded-2xl border border-cream-dark">
            {/* Customer Option */}
            <button
              type="button"
              onClick={() => {
                setRole('customer');
                setErrors((prev) => ({ ...prev, studioName: null, craftDiscipline: null, adminPasskey: null }));
              }}
              className={`p-3 rounded-xl flex items-center gap-2.5 text-left transition ${
                role === 'customer'
                  ? 'bg-white text-green shadow-sm border border-cream-dark'
                  : 'text-brandText-muted hover:text-brandText'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                  role === 'customer' ? 'bg-green text-gold' : 'bg-cream-dark text-brandText-light'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-xs">Collector</p>
                <p className="text-[10px] text-brandText-light line-clamp-1">Buy crafts</p>
              </div>
            </button>

            {/* Artisan Option */}
            <button
              type="button"
              onClick={() => {
                setRole('artisan');
                setErrors((prev) => ({ ...prev, adminPasskey: null }));
              }}
              className={`p-3 rounded-xl flex items-center gap-2.5 text-left transition ${
                role === 'artisan'
                  ? 'bg-white text-terracotta shadow-sm border border-cream-dark'
                  : 'text-brandText-muted hover:text-brandText'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                  role === 'artisan' ? 'bg-terracotta text-white' : 'bg-cream-dark text-brandText-light'
                }`}
              >
                <Hammer className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-xs">Artisan</p>
                <p className="text-[10px] text-brandText-light line-clamp-1">Studio sales</p>
              </div>
            </button>

            {/* Admin Option */}
            <button
              type="button"
              onClick={() => {
                setRole('admin');
                setErrors((prev) => ({ ...prev, studioName: null, craftDiscipline: null }));
              }}
              className={`p-3 rounded-xl flex items-center gap-2.5 text-left transition ${
                role === 'admin'
                  ? 'bg-white text-green shadow-sm border border-cream-dark'
                  : 'text-brandText-muted hover:text-brandText'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                  role === 'admin' ? 'bg-green text-gold' : 'bg-cream-dark text-brandText-light'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-xs">Admin</p>
                <p className="text-[10px] text-brandText-light line-clamp-1">Governance</p>
              </div>
            </button>
          </div>

          <p className="text-[11px] text-brandText-muted text-center pt-1">
            {role === 'customer'
              ? '✨ As a Collector, browse authentic handicrafts, track shipments, and review village makers.'
              : role === 'artisan'
              ? '🏺 As an Artisan, gain a dedicated studio dashboard, showcase items, and receive direct fair-trade payments.'
              : '🛡️ As a Platform Admin, vet artisan studios, moderate crafts, and manage platform escrow.'}
          </p>
        </div>

        {/* REGISTRATION FORM */}
        {serverError && (
          <div
            className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 text-center font-medium"
            role="alert"
          >
            {serverError}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Full Name */}
          <div>
            <label
              htmlFor="register-name"
              className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5"
            >
              Full Name *
            </label>
            <div className="relative">
              <User
                className="w-4 h-4 text-brandText-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="register-name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Rohini Jayawardena"
                className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 transition ${
                  errors.name
                    ? 'border-rose-400 focus:ring-rose-400'
                    : 'border-cream-dark focus:border-terracotta focus:ring-terracotta'
                }`}
                aria-invalid={errors.name ? 'true' : 'false'}
              />
            </div>
            {errors.name && <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.name}</p>}
          </div>

          {/* Email Address & Phone Number Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="register-email"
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
                  id="register-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="rohini@example.com"
                  className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 transition ${
                    errors.email
                      ? 'border-rose-400 focus:ring-rose-400'
                      : 'border-cream-dark focus:border-terracotta focus:ring-terracotta'
                  }`}
                  aria-invalid={errors.email ? 'true' : 'false'}
                />
              </div>
              {errors.email && <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.email}</p>}
            </div>

            <div>
              <label
                htmlFor="register-phone"
                className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5"
              >
                Phone Number *
              </label>
              <div className="relative">
                <Phone
                  className="w-4 h-4 text-brandText-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="register-phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+94 77 123 4567"
                  className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 transition ${
                    errors.phone
                      ? 'border-rose-400 focus:ring-rose-400'
                      : 'border-cream-dark focus:border-terracotta focus:ring-terracotta'
                  }`}
                  aria-invalid={errors.phone ? 'true' : 'false'}
                />
              </div>
              {errors.phone && <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.phone}</p>}
            </div>
          </div>

          {/* ADMIN INVITE PASSKEY */}
          {role === 'admin' && (
            <div className="p-4 bg-cream/70 rounded-2xl border border-cream-dark space-y-2 animate-fade-in">
              <div className="flex items-center gap-1.5 text-xs text-green font-bold">
                <ShieldCheck className="w-4 h-4 text-gold" />
                <span>Platform Admin Verification</span>
              </div>
              <div>
                <label
                  htmlFor="register-admin-passkey"
                  className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5"
                >
                  Admin Invite Passkey *
                </label>
                <input
                  id="register-admin-passkey"
                  name="adminPasskey"
                  type="password"
                  value={formData.adminPasskey}
                  onChange={handleChange}
                  placeholder="Enter admin passkey (Dev: LANKA-ADMIN-2026)"
                  className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 ${
                    errors.adminPasskey
                      ? 'border-rose-400 focus:ring-rose-400'
                      : 'border-cream-dark focus:ring-terracotta'
                  }`}
                />
                {errors.adminPasskey && (
                  <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.adminPasskey}</p>
                )}
              </div>
            </div>
          )}

          {/* ARTISAN-SPECIFIC STUDIO DETAILS */}
          {role === 'artisan' && (
            <div className="p-4 bg-cream/70 rounded-2xl border border-cream-dark space-y-4 animate-fade-in">
              <div className="flex items-center gap-1.5 text-xs text-terracotta font-bold">
                <Building className="w-4 h-4" />
                <span>Artisan Studio & Craft Discipline</span>
              </div>

              <div>
                <label
                  htmlFor="register-studio"
                  className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5"
                >
                  Workshop / Studio Name *
                </label>
                <input
                  id="register-studio"
                  name="studioName"
                  type="text"
                  value={formData.studioName}
                  onChange={handleChange}
                  placeholder="e.g. Rohini Dumbara Handloom Cooperative"
                  className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 ${
                    errors.studioName
                      ? 'border-rose-400 focus:ring-rose-400'
                      : 'border-cream-dark focus:ring-terracotta'
                  }`}
                />
                {errors.studioName && (
                  <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.studioName}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="register-craft"
                    className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5"
                  >
                    Primary Craft *
                  </label>
                  <select
                    id="register-craft"
                    name="craftDiscipline"
                    value={formData.craftDiscipline}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-cream-dark bg-white text-xs text-brandText focus:outline-none focus:ring-1 focus:ring-terracotta cursor-pointer"
                  >
                    <option value="Dumbara Weaving & Textiles">Dumbara Weaving & Textiles</option>
                    <option value="Wood Carving & Traditional Masks">Wood Carving & Traditional Masks</option>
                    <option value="Stoneware & Terracotta Pottery">Stoneware & Terracotta Pottery</option>
                    <option value="Pure Ceylon Spices & Botanicals">Pure Ceylon Spices & Botanicals</option>
                    <option value="Brassware & Metal Sculpting">Brassware & Metal Sculpting</option>
                    <option value="Handloom Batik & Silk Art">Handloom Batik & Silk Art</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="register-region"
                    className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5"
                  >
                    Heritage Region
                  </label>
                  <select
                    id="register-region"
                    name="region"
                    value={formData.region}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-cream-dark bg-white text-xs text-brandText focus:outline-none focus:ring-1 focus:ring-terracotta cursor-pointer"
                  >
                    <option value="Central Province (Kandy)">Central Province (Kandy)</option>
                    <option value="Central Province (Matale)">Central Province (Matale)</option>
                    <option value="Southern Province (Galle)">Southern Province (Galle)</option>
                    <option value="Southern Province (Ambalangoda)">Southern Province (Ambalangoda)</option>
                    <option value="Western Province (Kalutara)">Western Province (Kalutara)</option>
                    <option value="North Western (Kurunegala)">North Western (Kurunegala)</option>
                    <option value="Sabaragamuwa (Ratnapura)">Sabaragamuwa (Ratnapura)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Password & Confirm Password Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="register-password"
                className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5"
              >
                Password (min 6 chars) *
              </label>
              <div className="relative">
                <Lock
                  className="w-4 h-4 text-brandText-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="register-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`w-full pl-10 pr-10 py-2.5 rounded-xl border bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 transition ${
                    errors.password
                      ? 'border-rose-400 focus:ring-rose-400'
                      : 'border-cream-dark focus:border-terracotta focus:ring-terracotta'
                  }`}
                  aria-invalid={errors.password ? 'true' : 'false'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brandText-light hover:text-brandText p-1 focus:outline-none"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.password}</p>}
            </div>

            <div>
              <label
                htmlFor="register-confirm-password"
                className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5"
              >
                Confirm Password *
              </label>
              <div className="relative">
                <Lock
                  className="w-4 h-4 text-brandText-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="register-confirm-password"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`w-full pl-10 pr-10 py-2.5 rounded-xl border bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 transition ${
                    errors.confirmPassword
                      ? 'border-rose-400 focus:ring-rose-400'
                      : 'border-cream-dark focus:border-terracotta focus:ring-terracotta'
                  }`}
                  aria-invalid={errors.confirmPassword ? 'true' : 'false'}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brandText-light hover:text-brandText p-1 focus:outline-none"
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.confirmPassword}</p>
              )}
            </div>
          </div>

          {/* Terms & Conditions Agreement */}
          <div className="pt-2">
            <div className="flex items-start gap-2.5">
              <input
                id="agree-terms"
                name="agreeTerms"
                type="checkbox"
                checked={formData.agreeTerms}
                onChange={handleChange}
                className="mt-0.5 w-4 h-4 rounded text-terracotta border-cream-dark focus:ring-terracotta accent-terracotta cursor-pointer"
              />
              <label htmlFor="agree-terms" className="text-xs text-brandText-muted cursor-pointer leading-relaxed select-none">
                I agree to the LankaCraft <span className="font-semibold text-brandText">Terms of Service</span> and uphold the{' '}
                <span className="font-semibold text-green">Artisan Ethical Fair-Trade Pledge</span>.
              </label>
            </div>
            {errors.agreeTerms && (
              <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.agreeTerms}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 px-6 rounded-xl bg-terracotta hover:bg-terracotta-hover text-white text-xs font-bold uppercase tracking-wider transition shadow-sm active:scale-95 flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-terracotta disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Creating Account...</span>
              </>
            ) : (
              <>
                <span>Complete Registration</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </>
            )}
          </button>
        </form>

        {/* Switch to Login */}
        <div className="text-center pt-2">
          <p className="text-xs text-brandText-muted">
            Already registered with LankaCraft?{' '}
            <Link to="/login" className="font-bold text-green hover:underline ml-1">
              Sign In to Your Account
            </Link>
          </p>
        </div>

        {/* Trust Note */}
        <div className="pt-3 border-t border-cream flex items-center justify-center gap-1.5 text-[10px] text-brandText-muted text-center">
          <ShieldCheck className="w-3.5 h-3.5 text-green shrink-0" aria-hidden="true" />
          <span>Encrypted data transmission • Verified Sri Lankan handicraft registry</span>
        </div>
      </div>
    </div>
  );
}
