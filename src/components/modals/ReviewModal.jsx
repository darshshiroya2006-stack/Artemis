import React, { useState } from 'react';
import { X, Star, Upload, CheckCircle2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const ReviewModal = ({ isOpen, onClose, onAddReview }) => {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [comment, setComment] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const { showToast } = useToast();

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !comment) {
      showToast('Please provide your name and review comment', 'error');
      return;
    }

    const newRev = {
      id: `rev-${Date.now()}`,
      author: name,
      verified: true,
      rating,
      date: 'Just now',
      comment,
      photo: photoUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop'
    };

    onAddReview(newRev);
    showToast('Thank you! Your verified review has been published.', 'success');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-fade-in"
      />

      <div className="relative bg-[#F9F8F6] w-full max-w-lg border border-[#E5E3DF] shadow-2xl p-6 space-y-6 z-50 animate-fade-in">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E3DF] pb-4">
          <div>
            <h3 className="font-serif-luxury text-lg font-bold tracking-[0.15em] text-[#1C1C1C] uppercase">
              WRITE A VERIFIED REVIEW
            </h3>
            <p className="text-xs text-neutral-500 font-light">Share your style feedback with Hamptons community</p>
          </div>
          <button onClick={onClose} className="p-1 text-neutral-500 hover:text-black">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Star Selection */}
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#1C1C1C]">Rating</label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1 text-amber-400 focus:outline-none"
                >
                  <Star className={`w-6 h-6 ${(hoverRating || rating) >= star ? 'fill-current' : 'stroke-neutral-300'}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#1C1C1C]">Your Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className="w-full bg-white border border-[#D5D1C7] px-3 py-2 text-xs focus:outline-none focus:border-[#1C1C1C]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#1C1C1C]">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="rahul@example.com"
                className="w-full bg-white border border-[#D5D1C7] px-3 py-2 text-xs focus:outline-none focus:border-[#1C1C1C]"
              />
            </div>
          </div>

          {/* Review Comment */}
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#1C1C1C]">Review Comment *</label>
            <textarea
              required
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell us about the fabric quality, fit, embroidery detailing..."
              className="w-full bg-white border border-[#D5D1C7] px-3 py-2 text-xs focus:outline-none focus:border-[#1C1C1C]"
            />
          </div>

          {/* Photo Attachment URL Input */}
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#1C1C1C]">Photo Attachment (Optional Image URL)</label>
            <div className="flex items-center gap-2">
              <input
                type="url"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                placeholder="https://images.unsplash.com/photo-..."
                className="flex-1 bg-white border border-[#D5D1C7] px-3 py-2 text-xs focus:outline-none focus:border-[#1C1C1C]"
              />
              <div className="p-2 bg-[#EFECE6] border border-[#D5D1C7] text-neutral-600">
                <Upload className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Submit CTA */}
          <div className="pt-3">
            <button
              type="submit"
              className="w-full py-3 bg-[#1C1C1C] text-white text-xs font-semibold tracking-[0.2em] uppercase hover:bg-black transition-colors"
            >
              SUBMIT VERIFIED REVIEW
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
