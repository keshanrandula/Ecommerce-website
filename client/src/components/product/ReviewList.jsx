import React, { useState } from 'react';
import Rating from '../common/Rating';
import Button from '../common/Button';

export default function ReviewList({ productId }) {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      author: 'Sophia Martinez',
      rating: 5,
      date: '2 weeks ago',
      comment: 'The glaze finish on this teapot is even more stunning in person. It retains heat remarkably well and pouring is completely drip-free. A true collector heirloom!'
    },
    {
      id: 2,
      author: 'David Chen',
      rating: 5,
      date: '1 month ago',
      comment: 'Shipped in sturdy recyclable packaging with a lovely handwritten note from the artisan. You can feel the tactile human touch in the clay.'
    }
  ]);

  const [newReview, setNewReview] = useState({ author: '', rating: 5, comment: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newReview.author || !newReview.comment) return;
    setReviews([
      {
        id: Date.now(),
        author: newReview.author,
        rating: Number(newReview.rating),
        date: 'Just now',
        comment: newReview.comment,
      },
      ...reviews,
    ]);
    setNewReview({ author: '', rating: 5, comment: '' });
  };

  return (
    <div className="space-y-8">
      {/* Existing Reviews */}
      <div className="space-y-4">
        {reviews.map((rev) => (
          <div key={rev.id} className="p-4 bg-stone-50 rounded-2xl border border-stone-200/80">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-xs text-gray-900">{rev.author}</span>
              <span className="text-[11px] text-gray-400">{rev.date}</span>
            </div>
            <Rating value={rev.rating} showCount={false} />
            <p className="text-xs text-gray-600 mt-2 leading-relaxed">{rev.comment}</p>
          </div>
        ))}
      </div>

      {/* Add Review Form */}
      <form onSubmit={handleSubmit} className="p-6 bg-white rounded-2xl border border-stone-200 space-y-4">
        <h4 className="font-bold text-sm text-gray-900">Write an Artisan Review</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Your Name</label>
            <input
              type="text"
              value={newReview.author}
              onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
              className="w-full px-3 py-2 border rounded-xl text-xs"
              placeholder="e.g. Maria Vance"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Rating</label>
            <select
              value={newReview.rating}
              onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
              className="w-full px-3 py-2 border rounded-xl text-xs"
            >
              <option value="5">5 - Exceptional Handcraft</option>
              <option value="4">4 - Very Good Quality</option>
              <option value="3">3 - Average</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Your Feedback</label>
          <textarea
            rows="3"
            value={newReview.comment}
            onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
            className="w-full px-3 py-2 border rounded-xl text-xs"
            placeholder="Share what you appreciate about the materials and craft..."
            required
          />
        </div>

        <Button type="submit" size="sm">
          Submit Review
        </Button>
      </form>
    </div>
  );
}
