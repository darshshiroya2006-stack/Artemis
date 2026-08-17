import React, { useState, useRef, useEffect } from 'react';
import { X, Star, Camera, CheckCircle2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import { reviewService } from '../../services/reviewService';

export default function WriteReviewModal({ isOpen, onClose, onAddReview }) {
  const { showToast } = useToast();
  const { user, isAuthenticated } = useAuth ? useAuth() : { user: null, isAuthenticated: false };

  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [files, setFiles] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fileInputRef = useRef(null);

  // Pre-fill member details if logged in
  useEffect(() => {
    if (isOpen && user) {
      setName(user.name || '');
      setEmail(user.email || '');
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  const handleDrop = (e) => {
    e.preventDefault();
    const dropped = Array.from(e.dataTransfer.files || []);
    if (dropped.length) setFiles((prev) => [...prev, ...dropped].slice(0, 3));
  };

  const handleFileSelect = (e) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length) setFiles((prev) => [...prev, ...selected].slice(0, 3));
  };

  const removeFile = (idx) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const resetForm = () => {
    setRating(5);
    setHoverRating(0);
    setTitle('');
    setComment('');
    setName(user?.name || '');
    setEmail(user?.email || '');
    setFiles([]);
    setIsSubmitting(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !comment.trim()) {
      showToast('Please provide your name and review comments.', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        author: name.trim(),
        rating,
        title: title.trim(),
        comment: comment.trim(),
        photo: files[0] ? URL.createObjectURL(files[0]) : null,
        date: 'Just now',
        verified: true,
      };

      // Persist through the dedicated Service Layer
      const createdReview = await reviewService.addReview(payload);

      if (onAddReview) {
        onAddReview(createdReview);
      }

      showToast('Thank you! Your verified review has been published.', 'success');
      resetForm();
      onClose();
    } catch (err) {
      showToast(err.message || 'Failed to submit review. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <div
        onClick={!isSubmitting ? onClose : undefined}
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity animate-fade-in"
      />

      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#F9F8F6] p-5 sm:p-7 rounded-xs border border-[#D5D1C7] shadow-2xl z-50 animate-fade-in">
        {/* Header */}
        <div className="flex items-start justify-between mb-5 pb-3 border-b border-[#E5E3DF]">
          <div>
            <span className="text-[10px] tracking-[0.2em] font-semibold text-neutral-400 uppercase">
              Artemis Verified Experience
            </span>
            <h3 className="text-base sm:text-lg font-serif-luxury text-[#1C1C1C] font-semibold uppercase tracking-wider">
              Write a Verified Review
            </h3>
          </div>
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="p-1 text-neutral-500 hover:text-black cursor-pointer disabled:opacity-40"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Rating Stars Selector */}
          <div>
            <label className="text-xs font-semibold text-[#1C1C1C] uppercase tracking-wider block mb-1.5">
              Overall Rating
            </label>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setRating(s)}
                  onMouseEnter={() => setHoverRating(s)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1 focus:outline-none cursor-pointer transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-6 h-6 sm:w-7 sm:h-7 transition-colors ${
                      (hoverRating || rating) >= s
                        ? 'text-amber-500 fill-amber-500'
                        : 'text-neutral-300'
                    }`}
                  />
                </button>
              ))}
              <span className="text-xs font-semibold text-neutral-700 ml-2">
                {rating} of 5 Stars
              </span>
            </div>
          </div>

          {/* Review Title */}
          <div>
            <label className="text-[11px] font-semibold uppercase tracking-wider text-neutral-600 block mb-1">
              Headline
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Summarize your experience (e.g. Exceptional linen craftsmanship)"
              className="w-full bg-white border border-[#D5D1C7] px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-black rounded-xs"
            />
          </div>

          {/* Review Comment */}
          <div>
            <label className="text-[11px] font-semibold uppercase tracking-wider text-neutral-600 block mb-1">
              Comments & Fit Feedback *
            </label>
            <textarea
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell us about the fabric touch, fit, breathability, and aesthetic..."
              rows={4}
              className="w-full bg-white border border-[#D5D1C7] px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-black resize-none rounded-xs leading-relaxed"
            />
          </div>

          {/* Picture / Media Upload Box */}
          <div>
            <label className="text-[11px] font-semibold uppercase tracking-wider text-neutral-600 block mb-1">
              Add Photos (Optional)
            </label>
            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              onClick={() => fileInputRef.current && fileInputRef.current.click()}
              className="w-full border-2 border-dashed border-[#D5D1C7] bg-white rounded-xs p-3.5 sm:p-4 flex items-center gap-3 cursor-pointer hover:bg-neutral-50 transition-colors"
            >
              <div className="p-2 bg-[#F5F4F0] rounded-xs border border-[#D5D1C7] shrink-0">
                <Camera className="w-5 h-5 text-neutral-700" />
              </div>
              <div className="text-xs text-neutral-600">
                <span className="font-semibold text-black">Click to upload</span> or drag & drop (up to 3 photos)
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleFileSelect}
              />
            </div>

            {files.length > 0 && (
              <div className="mt-3 grid grid-cols-3 gap-2">
                {files.map((f, i) => (
                  <div key={i} className="relative border border-[#D5D1C7] rounded-xs overflow-hidden">
                    <img
                      src={URL.createObjectURL(f)}
                      alt={f.name}
                      className="w-full h-20 sm:h-24 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeFile(i)}
                      className="absolute top-1 right-1 bg-black/70 text-white rounded-full p-1 text-xs cursor-pointer hover:bg-black"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Author Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wider text-neutral-600 block mb-1">
                Your Name (Public) *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rohan V."
                className="w-full bg-white border border-[#D5D1C7] px-3.5 py-2.5 text-xs focus:outline-none focus:border-black rounded-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wider text-neutral-600 block mb-1">
                Your Email (Private)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="rohan@example.com"
                className="w-full bg-white border border-[#D5D1C7] px-3.5 py-2.5 text-xs focus:outline-none focus:border-black rounded-xs"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#E5E3DF]">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => {
                resetForm();
                onClose();
              }}
              className="px-4 py-2.5 bg-transparent border border-[#D5D1C7] text-xs font-semibold uppercase tracking-wider text-[#1C1C1C] hover:bg-neutral-100 cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 bg-[#1C1C1C] text-white text-xs font-bold uppercase tracking-[0.18em] hover:bg-black transition-all shadow-md cursor-pointer disabled:opacity-60 flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <span className="inline-block w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Publishing...</span>
                </>
              ) : (
                <span>Publish Review</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
