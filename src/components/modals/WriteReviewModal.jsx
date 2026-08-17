import React, { useState, useRef } from 'react';
import { X, Star, Camera } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function WriteReviewModal({ isOpen, onClose, onAddReview }) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [files, setFiles] = useState([]);
  const { showToast } = useToast ? useToast() : { showToast: () => {} };
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleDrop = (e) => {
    e.preventDefault();
    const dropped = Array.from(e.dataTransfer.files || []);
    if (dropped.length) setFiles(prev => [...prev, ...dropped].slice(0, 3));
  };

  const handleFileSelect = (e) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length) setFiles(prev => [...prev, ...selected].slice(0, 3));
  };

  const removeFile = (idx) => {
    setFiles(prev => prev.filter((_, i) => i !== idx));
  };

  const resetForm = () => {
    setRating(5);
    setHoverRating(0);
    setTitle('');
    setComment('');
    setName('');
    setEmail('');
    setFiles([]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !comment) {
      showToast && showToast('Please provide your name and comment', 'error');
      return;
    }

    const newReview = {
      id: `rev-${Date.now()}`,
      author: name,
      rating,
      title,
      comment,
      photo: files[0] ? URL.createObjectURL(files[0]) : null,
      date: 'Just now',
      verified: false
    };

    onAddReview && onAddReview(newReview);
    showToast && showToast('Thank you! Your review has been submitted.', 'success');
    resetForm();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-sm" />

      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white p-4 sm:p-6 rounded-md border border-[#D5D1C7] shadow-2xl z-50">
        {/* Header */}
        <div className="flex items-start justify-between mb-4 pb-2 border-b border-[#E5E3DF]">
          <h3 className="text-base sm:text-lg font-serif text-[#1C1C1C] font-semibold">Write a review</h3>
          <button onClick={onClose} className="p-1 text-neutral-600 hover:text-black cursor-pointer" aria-label="Close modal">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Stars */}
          <div>
            <label className="text-xs font-medium text-neutral-600 block mb-1.5">Your rating</label>
            <div className="flex items-center gap-1.5 sm:gap-2">
              {[1,2,3,4,5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setRating(s)}
                  onMouseEnter={() => setHoverRating(s)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1 focus:outline-none cursor-pointer"
                >
                  <Star
                    className={`w-6 h-6 sm:w-7 sm:h-7 transition-colors ${ (hoverRating || rating) >= s ? 'text-amber-400 fill-amber-400' : 'text-neutral-300' }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Review Title */}
          <div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give your review a title"
              className="w-full bg-[#FAF9F6] border border-[#D5D1C7] px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-black rounded-xs"
            />
          </div>

          {/* Review Comment */}
          <div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write your comments here"
              rows={4}
              className="w-full bg-[#FAF9F6] border border-[#D5D1C7] px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-black resize-none rounded-xs"
            />
          </div>

          {/* Upload Box */}
          <div>
            <label className="text-xs font-medium text-neutral-600 block mb-1.5">Picture / Video</label>
            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              onClick={() => fileInputRef.current && fileInputRef.current.click()}
              className="w-full border-2 border-dashed border-[#D5D1C7] bg-[#FAF9F6] rounded-md p-3 sm:p-4 flex items-center gap-3 cursor-pointer hover:bg-neutral-50 transition-colors"
            >
              <div className="p-2 bg-white rounded-md border border-[#D5D1C7] shrink-0">
                <Camera className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-700" />
              </div>
              <div className="text-xs sm:text-sm text-neutral-600">
                Drag & drop files here or click to upload (max 3)
              </div>
              <input ref={fileInputRef} type="file" accept="image/*,video/*" multiple className="hidden" onChange={handleFileSelect} />
            </div>

            {files.length > 0 && (
              <div className="mt-3 grid grid-cols-3 gap-2">
                {files.map((f, i) => (
                  <div key={i} className="relative border border-[#D5D1C7] rounded-md overflow-hidden">
                    {f.type.startsWith('image') ? (
                      <img src={URL.createObjectURL(f)} alt={f.name} className="w-full h-20 sm:h-24 object-cover" />
                    ) : (
                      <div className="w-full h-20 sm:h-24 bg-neutral-100 flex items-center justify-center text-xs p-1 text-center">{f.name}</div>
                    )}
                    <button type="button" onClick={() => removeFile(i)} className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-1 text-xs cursor-pointer">✕</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name (public)"
              className="w-full bg-[#FAF9F6] border border-[#D5D1C7] px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-black rounded-xs"
            />
            <div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email (private)"
                className="w-full bg-[#FAF9F6] border border-[#D5D1C7] px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-black rounded-xs"
              />
              <p className="text-[10px] sm:text-[11px] text-neutral-500 mt-1">We will never share your email. Used only for verification.</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button type="button" onClick={() => { resetForm(); onClose(); }} className="px-3.5 sm:px-4 py-2 bg-transparent border border-[#D5D1C7] text-xs sm:text-sm text-[#1C1C1C] hover:bg-neutral-50 cursor-pointer">
              Cancel
            </button>
            <button type="submit" className="px-4 sm:px-5 py-2 bg-[#1C1C1C] text-white text-xs sm:text-sm font-semibold hover:bg-black transition-colors cursor-pointer shadow-sm">
              Submit Review
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
