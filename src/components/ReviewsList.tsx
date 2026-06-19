import React, { useState } from 'react';
import { Star, CheckCircle, MessageSquare, Plus, PenTool, Award } from 'lucide-react';
import { ProductReview } from '../types';
import { PRODUCT_REVIEWS, COFFEE_PRODUCTS } from '../data';

interface ReviewsListProps {
  reviews: ProductReview[];
  onAddReview: (review: ProductReview) => void;
}

export default function ReviewsList({ reviews, onAddReview }: ReviewsListProps) {
  const [showForm, setShowForm] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [newProduct, setNewProduct] = useState('Attikan Estate');
  const [reviewerName, setReviewerName] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !newComment.trim()) return;

    const reviewItem: ProductReview = {
      id: `rev-${Date.now()}`,
      userName: reviewerName,
      productName: newProduct,
      rating: newRating,
      comment: newComment,
      date: new Date().toISOString().split('T')[0],
      verified: true // Mark as verified because our simulated user is actively logged in!
    };

    onAddReview(reviewItem);
    setSubmitSuccess(true);
    setReviewerName('');
    setNewComment('');
    setNewRating(5);
    
    setTimeout(() => {
      setSubmitSuccess(false);
      setShowForm(false);
    }, 2000);
  };

  // Compute stats of stars
  const averageRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);
  const fiveStarsCount = reviews.filter(r => r.rating === 5).length;
  const fourStarsCount = reviews.filter(r => r.rating === 4).length;

  return (
    <div className="space-y-8 animate-fade-in" id="reviews-ledger-section">
      {/* Average score and feedback highlights */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Rating average summary */}
        <div className="md:col-span-4 bg-[#fcfbf7] border border-stone-200 rounded-xl p-6 text-center space-y-3">
          <span className="text-[10px] font-mono tracking-widest text-[#0c2340] font-black uppercase">
            COMMUNITY SCORE
          </span>
          <div className="flex flex-col items-center">
            <span className="text-5xl font-sans font-black text-stone-900 leading-none">
              {averageRating}
            </span>
            <div className="flex space-x-1 text-amber-400 mt-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star 
                  key={star} 
                  className={`h-4 w-4 ${star <= Math.round(parseFloat(averageRating)) ? 'fill-amber-400' : 'text-stone-200'}`} 
                />
              ))}
            </div>
            <span className="text-xs text-stone-500 font-sans mt-2 font-medium">Based on {reviews.length} authentic evaluations</span>
          </div>
        </div>

        {/* Detailed breakdown list */}
        <div className="md:col-span-5 bg-white border border-stone-200 rounded-xl p-5 space-y-2">
          <h4 className="text-[10px] font-mono text-stone-500 uppercase font-black tracking-wider mb-2">
            RATING DISTRIBUTION
          </h4>
          {[
            { label: '5 Stars', count: fiveStarsCount, pct: Math.round((fiveStarsCount / reviews.length) * 100) },
            { label: '4 Stars', count: fourStarsCount, pct: Math.round((fourStarsCount / reviews.length) * 100) },
            { label: '3 Stars', count: reviews.filter(r => r.rating === 3).length, pct: Math.round((reviews.filter(r => r.rating === 3).length / reviews.length) * 100) },
            { label: '2 Stars', count: reviews.filter(r => r.rating === 2).length, pct: Math.round((reviews.filter(r => r.rating === 2).length / reviews.length) * 100) },
            { label: '1 Star', count: reviews.filter(r => r.rating === 1).length, pct: Math.round((reviews.filter(r => r.rating === 1).length / reviews.length) * 100) }
          ].map((bar, idx) => (
            <div key={idx} className="flex items-center text-xs text-stone-600 font-sans space-x-3">
              <span className="w-12 text-left font-medium shrink-0">{bar.label}</span>
              <div className="flex-1 h-2 bg-stone-100 rounded-full overflow-hidden">
                <div 
                  className="bg-amber-400 h-full rounded-full transition-all"
                  style={{ width: `${isNaN(bar.pct) ? 0 : bar.pct}%` }}
                />
              </div>
              <span className="w-8 text-right font-mono text-stone-400 font-bold">{bar.count}</span>
            </div>
          ))}
        </div>

        {/* CTA to write review */}
        <div className="md:col-span-3 text-center md:text-left">
          <div className="space-y-4">
            <h4 className="text-sm font-sans font-bold text-stone-900 leading-snug">Have you savored our freshly roasted single estates?</h4>
            <button
              onClick={() => {
                setShowForm(!showForm);
                setSubmitSuccess(false);
              }}
              className="w-full py-2.5 bg-[#0c2340] hover:bg-slate-900 text-[#fcfbf7] rounded-lg font-sans text-xs font-bold transition-all shadow flex items-center justify-center space-x-2"
            >
              <PenTool className="h-3.5 w-3.5 text-amber-400" />
              <span>Write a Roastery Review</span>
            </button>
          </div>
        </div>
      </div>

      {/* Review input Form Drawer */}
      {showForm && (
        <form 
          onSubmit={handleSubmit}
          className="bg-stone-50 rounded-2xl border border-amber-400/40 p-6 space-y-4 shadow-sm max-w-xl mx-auto animate-fade-in-down"
        >
          <div className="flex justify-between items-center border-b border-stone-200 pb-2">
            <h4 className="font-sans font-bold text-stone-900 text-sm flex items-center space-x-1.5">
              <Award className="h-4 w-4 text-[#0c2340]" />
              <span>Share Tasting Experience</span>
            </h4>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-stone-400 hover:text-stone-900 font-mono text-xs font-bold"
            >
              ✕ Close
            </button>
          </div>

          {submitSuccess ? (
            <div className="py-6 text-center text-emerald-800 font-sans text-xs space-y-1.5">
              <CheckCircle className="h-8 w-8 text-emerald-600 mx-auto" />
              <h5 className="font-bold">Review Appended Successfully!</h5>
              <p className="text-stone-500">Thank you for sharing your sensory palate notes with other Indian coffee lovers.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Reviewer name */}
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold uppercase tracking-wide text-stone-600 block">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Lavanya I."
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 rounded-lg text-xs font-sans text-stone-800 bg-white focus:outline-none focus:ring-1 focus:ring-[#0c2340]"
                  />
                </div>

                {/* Choose Product */}
                <div className="space-y-1 font-sans">
                  <label className="text-[10px] font-mono font-bold uppercase tracking-wide text-stone-600 block">
                    Target Coffee
                  </label>
                  <select
                    value={newProduct}
                    onChange={(e) => setNewProduct(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 rounded-lg text-xs text-stone-800 bg-white focus:outline-none"
                  >
                    {COFFEE_PRODUCTS.filter(p => p.category !== 'Equipment').map((p) => (
                      <option key={p.id} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Star rating selection */}
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wide text-stone-600 block">
                  Flavor Rating
                </label>
                <div className="flex space-x-1.5 text-stone-300">
                  {[1, 2, 3, 4, 5].map((starIdx) => (
                    <button
                      type="button"
                      key={starIdx}
                      onClick={() => setNewRating(starIdx)}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star 
                        className={`h-6 w-6 stroke-[1.5] ${
                          starIdx <= newRating 
                            ? 'fill-amber-400 text-amber-500' 
                            : 'text-stone-300'
                        }`} 
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Comment text */}
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wide text-stone-600 block">
                  Estate Aromatics & Tasting Notes
                </label>
                <textarea
                  required
                  rows={3}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Describe your brewing method, sensory aromas (chocolate, fruit notes), and milk compatibility notes..."
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg text-xs font-sans text-stone-800 bg-white focus:outline-none focus:ring-1 focus:ring-[#0c2340]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#0c2340] hover:bg-slate-900 text-[#fcfbf7] rounded-lg font-sans text-xs font-bold transition-all flex items-center justify-center space-x-1"
              >
                <span>Commit Review</span>
              </button>
            </div>
          )}
        </form>
      )}

      {/* Review items ledger list */}
      <div className="space-y-4" id="reviews-list">
        {reviews.map((r) => (
          <div
            key={r.id}
            className="bg-white border border-stone-200 rounded-xl p-5 shadow-sm space-y-3 relative group"
          >
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-sans font-extrabold text-stone-900 text-sm">
                  {r.userName}
                </h4>
                <div className="flex items-center space-x-2 text-[11px] text-stone-400 font-mono mt-0.5">
                  <span>Reviewed:</span>
                  <span className="font-semibold text-amber-600">{r.productName}</span>
                  <span>•</span>
                  <span>{r.date}</span>
                </div>
              </div>

              {/* Clickable ratings */}
              <div className="flex space-x-0.5 text-amber-400">
                {[1, 2, 3, 4, 5].map((bullet) => (
                  <Star 
                    key={bullet} 
                    className={`h-3 w-3 ${bullet <= r.rating ? 'fill-amber-400' : 'text-stone-200'}`} 
                  />
                ))}
              </div>
            </div>

            <p className="text-stone-700 font-sans text-xs sm:text-sm leading-relaxed">
              "{r.comment}"
            </p>

            {/* Verified buyer badge */}
            {r.verified && (
              <div className="inline-flex items-center space-x-1.5 text-[10px] text-emerald-700 font-mono font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                <CheckCircle className="h-3.5 w-3.5 text-emerald-600" />
                <span>Verified Fresh Bean Savorer</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
