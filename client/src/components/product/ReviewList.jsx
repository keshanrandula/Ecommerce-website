import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { Star, CheckCircle2 } from 'lucide-react';
import Button from '../common/Button';

/**
 * ReviewList Component
 * Displays collector ratings & reviews, and provides an accessible review submission form.
 * 
 * @param {string} props.productId - ID of the product being reviewed
 */
export default function ReviewList({ productId }) {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      author: 'Sophia Martinez',
      location: 'London, UK',
      rating: 5,
      date: '2 weeks ago',
      verified: true,
      comment: 'The glaze finish on this piece is breathtaking in person. It retains heat remarkably well and pouring is completely drip-free. A true collector heirloom that honors Sri Lankan pottery traditions.',
    },
    {
      id: 2,
      author: 'David Chen',
      location: 'Vancouver, Canada',
      rating: 5,
      date: '1 month ago',
      verified: true,
      comment: 'Shipped in biodegradable, sturdy packaging with a lovely handwritten note from the village workshop. You can feel the tactile human touch in the natural clay.',
    },
  ]);

  const [form, setForm] = useState({
    author: '',
    location: '',
    rating: 5,
    comment: '',
  });
  const [submittedMessage, setSubmittedMessage] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.author.trim() || !form.comment.trim()) {
      toast.error('Please enter your name and review comment.');
      return;
    }

    const newRev = {
      id: Date.now(),
      author: form.author.trim(),
      location: form.location.trim() || 'Collector',
      rating: Number(form.rating),
      date: 'Just now',
      verified: true,
      comment: form.comment.trim(),
    };

    setReviews([newRev, ...reviews]);
    setForm({ author: '', location: '', rating: 5, comment: '' });
    setSubmittedMessage(true);
    toast.success('Stuti! Thank you for sharing your review.');
    setTimeout(() => setSubmittedMessage(false), 3000);
  };

  return (
    <div className="space-y-10">
      {/* Existing Reviews List */}
      <div className="space-y-4" aria-label="Customer reviews list">
        {reviews.map((rev) => (
          <article
            key={rev.id}
            className="p-5 bg-cream/50 rounded-2xl border border-cream-dark space-y-2.5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-cream pb-2">
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-sm text-brandText">{rev.author}</span>
                {rev.verified && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-green bg-green/10 px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                    <span>Verified Collector</span>
                  </span>
                )}
              </div>
              <span className="text-[11px] text-brandText-light">{rev.date} • {rev.location}</span>
            </div>

            {/* Star Rating */}
            <div className="flex items-center gap-1 text-gold" aria-label={`${rev.rating} out of 5 stars`}>
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < rev.rating ? 'fill-gold text-gold' : 'text-cream-dark'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>

            <p className="text-xs text-brandText-muted leading-relaxed font-sans">
              {rev.comment}
            </p>
          </article>
        ))}
      </div>

      {/* Review Submission Form */}
      <section className="p-6 bg-white rounded-3xl border border-cream-dark shadow-sm space-y-4" aria-labelledby="write-review-heading">
        <h3 id="write-review-heading" className="font-serif font-bold text-base text-brandText">
          Share Your Collector Experience
        </h3>
        <p className="text-xs text-brandText-muted">
          Your feedback supports village artisans and helps fellow collectors appreciate handcrafted heritage.
        </p>

        {submittedMessage && (
          <div className="p-3 bg-green/10 text-green border border-green/20 rounded-xl text-xs font-semibold animate-fade-in" role="status">
            Stuti! Your review has been recorded.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="review-author" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                Your Name
              </label>
              <input
                id="review-author"
                type="text"
                required
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
                placeholder="Eleanor Vance"
                className="w-full px-3.5 py-2.5 rounded-xl border border-cream-dark text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 focus:ring-terracotta"
              />
            </div>

            <div>
              <label htmlFor="review-location" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                City, Country
              </label>
              <input
                id="review-location"
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="Melbourne, Australia"
                className="w-full px-3.5 py-2.5 rounded-xl border border-cream-dark text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 focus:ring-terracotta"
              />
            </div>

            <div>
              <label htmlFor="review-rating" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                Rating
              </label>
              <select
                id="review-rating"
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-cream-dark text-xs text-brandText bg-white focus:outline-none focus:ring-1 focus:ring-terracotta cursor-pointer"
              >
                <option value="5">5 ★ - Exceptional Masterwork</option>
                <option value="4">4 ★ - Highly Recommended</option>
                <option value="3">3 ★ - Satisfactory</option>
                <option value="2">2 ★ - Needs Improvement</option>
                <option value="1">1 ★ - Unsatisfactory</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="review-comment" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
              Review Comments
            </label>
            <textarea
              id="review-comment"
              rows="3"
              required
              value={form.comment}
              onChange={(e) => setForm({ ...form, comment: e.target.value })}
              placeholder="Describe the tactile quality, material provenance, and packaging care..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-cream-dark text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 focus:ring-terracotta"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center font-bold text-xs uppercase tracking-wider bg-terracotta hover:bg-terracotta-hover text-white px-6 py-3 rounded-xl transition shadow-sm focus-visible:ring-2 focus-visible:ring-terracotta"
          >
            Submit Artisan Review
          </button>
        </form>
      </section>
    </div>
  );
}
