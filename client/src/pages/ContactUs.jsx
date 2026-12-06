import React, { useState } from 'react';
import { toast } from 'react-toastify';
import useSeo from '../hooks/useSeo';
import { validateEmail, validateRequired } from '../utils/validators';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

/**
 * Contact Us Page (/contact)
 * Provides guild studio locations, concierge contact details, and an inquiry form with toast feedback.
 */
export default function ContactUs() {
  useSeo(
    'Contact Guild Concierge',
    'Reach LankaCraft Kandy Heritage Guild or Colombo Dispatch Hub for custom artisan commissions, order support, and craft inquiries.'
  );
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!validateRequired(formData.name)) {
      errs.name = 'Your name is required.';
    }
    if (!formData.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!validateEmail(formData.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!validateRequired(formData.message) || formData.message.trim().length < 10) {
      errs.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error('Please check the highlighted fields before sending.');
      return;
    }

    toast.success(`Ayubowan ${formData.name.trim()}! Your message has been sent to our Guild Concierge.`);
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      subject: 'General Inquiry',
      message: '',
    });
  };

  return (
    <div className="bg-cream py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green/10 text-green text-[10px] font-bold uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5 text-terracotta" aria-hidden="true" />
            Guild Concierge
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-black text-green">
            Contact LankaCraft
          </h1>
          <p className="text-xs sm:text-sm text-brandText-muted leading-relaxed">
            Questions about an artisan piece, custom commissions, international shipping, or joining our village cooperative? Our Kandy &amp; Colombo teams are here to help.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Guild Locations & Info */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-green-dark text-cream p-7 rounded-3xl space-y-6 shadow-sm">
              <div>
                <h2 className="text-lg font-serif font-bold text-white">
                  Visit Our Heritage Hubs
                </h2>
                <p className="text-xs text-cream/70 mt-1">
                  Connect directly with our curatorial and dispatch teams across Sri Lanka.
                </p>
              </div>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-white">Kandy Heritage Guild</p>
                    <p className="text-cream/75">14 Dalada Veediya, Kandy 20000, Sri Lanka</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-white">Colombo Dispatch Hub</p>
                    <p className="text-cream/75">28 Horton Place, Colombo 07, Sri Lanka</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-white">Telephone</p>
                    <p className="text-cream/75">+94 (11) 268-4500</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-white">Email</p>
                    <p className="text-cream/75">concierge@lankacraft.lk</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-white">Guild Hours</p>
                    <p className="text-cream/75">Mon – Sat: 9:00 AM – 6:00 PM (IST)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-3 bg-white p-7 sm:p-9 rounded-3xl border border-cream-dark shadow-sm">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-green/10 text-green flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h2 className="text-xl font-serif font-bold text-green">
                  Message Received
                </h2>
                <p className="text-xs text-brandText-muted max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out to LankaCraft. Our concierge team typically responds within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-xl bg-green hover:bg-green-dark text-white text-xs font-bold uppercase tracking-wider transition"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <h2 className="text-xl font-serif font-bold text-green">Send Us a Message</h2>
                  <p className="text-xs text-brandText-muted mt-0.5">
                    Fill out the form below and our team will respond promptly.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Kasun Jayasuriya"
                      className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 transition ${
                        errors.name
                          ? 'border-rose-400 focus:ring-rose-400'
                          : 'border-cream-dark focus:border-terracotta focus:ring-terracotta'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="kasun@example.com"
                      className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 transition ${
                        errors.email
                          ? 'border-rose-400 focus:ring-rose-400'
                          : 'border-cream-dark focus:border-terracotta focus:ring-terracotta'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-cream-dark bg-white text-xs text-brandText focus:outline-none focus:ring-1 focus:border-terracotta focus:ring-terracotta"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Custom Artisan Commission">Custom Artisan Commission</option>
                    <option value="Order & Shipping Support">Order &amp; Shipping Support</option>
                    <option value="Artisan Onboarding">Artisan Onboarding</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can assist you..."
                    className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 transition resize-none ${
                      errors.message
                        ? 'border-rose-400 focus:ring-rose-400'
                        : 'border-cream-dark focus:border-terracotta focus:ring-terracotta'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3 rounded-xl bg-green hover:bg-green-dark text-white text-xs font-bold uppercase tracking-wider transition shadow-sm active:scale-95 inline-flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
