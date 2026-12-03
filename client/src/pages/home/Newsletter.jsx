import React, { useState } from 'react';
import { toast } from 'react-toastify';

/**
 * Newsletter Component (Join the LankaCraft Gazette)
 * Clean, warm boutique email subscription box with immediate feedback.
 */
export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      toast.success('Ayubowan! Subscribed to the LankaCraft Gazette.');
    } else {
      toast.error('Please enter a valid email address.');
    }
  };

  return (
    <section className="py-16 bg-cream-card/60 border-t border-cream-dark" aria-labelledby="newsletter-heading">
      <div className="max-w-2xl mx-auto px-4 text-center space-y-4">
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta block">
          Village Craft Dispatches
        </span>
        <h2 id="newsletter-heading" className="text-2xl sm:text-3xl font-serif font-black text-green tracking-tight">
          Join the LankaCraft Gazette
        </h2>
        <p className="text-xs text-brandText-muted max-w-md mx-auto leading-relaxed">
          Receive stories of makers, exclusive releases of limited batches, and 10% off your first handmade heirloom.
        </p>

        {subscribed ? (
          <div className="p-3 bg-green/10 text-green text-xs font-bold rounded-xl border border-green/30 animate-fade-in" role="status">
            Ayubowan! You are now subscribed to the Gazette.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2" aria-label="Subscribe to newsletter">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address..."
              required
              className="flex-1 px-4 py-2.5 bg-white border border-cream-dark rounded-xl text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 focus:ring-terracotta"
            />
            <button
              type="submit"
              className="bg-terracotta hover:bg-terracotta-hover text-white text-xs font-bold px-6 py-2.5 rounded-xl transition shadow focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-terracotta"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
