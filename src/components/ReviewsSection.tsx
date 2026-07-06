import React, { useState } from 'react';
import { Star, MessageSquare, Plus, PenTool, CheckCircle, ShieldCheck } from 'lucide-react';
import { Review } from '../types';

interface ReviewsSectionProps {
  reviews: Review[];
  onAddReview: (review: Review) => void;
}

export default function ReviewsSection({ reviews, onAddReview }: ReviewsSectionProps) {
  // Local state for the add review form
  const [name, setName] = useState('');
  const [designation, setDesignation] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState('');
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !comment) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const newReview: Review = {
        id: `rev-${Date.now()}`,
        name,
        designation: designation || 'Imperial Guest',
        rating,
        comment,
        date: new Date().toISOString().split('T')[0],
      };

      onAddReview(newReview);
      setIsSubmitting(false);
      setSuccess(true);

      // Reset
      setName('');
      setDesignation('');
      setComment('');
      setRating(5);

      setTimeout(() => {
        setSuccess(false);
        setShowForm(false);
      }, 2500);
    }, 1500);
  };

  return (
    <section id="reviews" className="py-24 bg-[#080503] relative border-b border-[#cb9e53]/10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16 border-b border-[#cb9e53]/15 pb-8">
          <div className="text-left max-w-xl">
            <span className="font-serif italic text-sm text-[#cb9e53] tracking-widest block mb-2 uppercase">
              Imperial Guestbook
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#ead8b0] tracking-widest uppercase">
              Diner Experiences
            </h2>
            <div className="h-[2px] w-20 bg-[#cb9e53] my-4" />
            <p className="font-sans text-sm text-[#ead8b0]/70 leading-relaxed">
              Read the authentic reviews penned by our globally distinguished food critics, Michelin-enthusiasts, and families of local gourmands.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="px-6 py-4 border border-[#cb9e53] bg-gradient-to-r from-[#251808] to-[#0c0905] text-[#cb9e53] hover:text-[#0c0905] hover:bg-gradient-to-r hover:from-[#cb9e53] hover:to-[#dcbe7f] transition-all duration-300 font-display font-semibold text-xs uppercase tracking-widest rounded shadow-md flex items-center gap-2"
          >
            <PenTool className="w-4 h-4" />
            {showForm ? 'Close Reviewer' : 'Add Your Review'}
          </button>
        </div>

        {/* Collapsible Write a Review Form */}
        {showForm && (
          <div className="max-w-2xl mx-auto mb-16 p-6 sm:p-8 rounded-xl border-2 border-[#cb9e53]/30 bg-[#161009] shadow-xl text-left">
            {success ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-950 border border-emerald-500 flex items-center justify-center text-emerald-400 mx-auto">
                  <CheckCircle className="w-6 h-6 animate-bounce" />
                </div>
                <h4 className="font-display text-base font-bold text-white uppercase tracking-wider">
                  Review Published!
                </h4>
                <p className="font-serif italic text-xs text-[#cb9e53]">
                  Thank you for gracing our guestbook. Your words support our heritage.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-display text-sm font-bold text-white uppercase tracking-widest border-b border-[#cb9e53]/10 pb-2 mb-4">
                  Pen Your Shahi Culinary Review
                </h3>

                {/* Rating selection (Stars) */}
                <div>
                  <label className="text-[10px] font-display font-bold text-[#cb9e53] uppercase tracking-wider block mb-1.5">
                    Your Rating *
                  </label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((starValue) => {
                      const isHighlighted = (hoveredRating !== null ? hoveredRating : rating) >= starValue;
                      return (
                        <button
                          key={starValue}
                          type="button"
                          onMouseEnter={() => setHoveredRating(starValue)}
                          onMouseLeave={() => setHoveredRating(null)}
                          onClick={() => setRating(starValue)}
                          className="p-1 rounded text-[#cb9e53] transition-transform hover:scale-110"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              isHighlighted ? 'fill-current' : 'stroke-current fill-none'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="relative">
                    <input
                      type="text"
                      required
                      id="review_name"
                      placeholder="Your Name *"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="peer w-full bg-[#0c0905] border border-[#cb9e53]/20 focus:border-[#cb9e53] rounded pt-6 pb-2 px-3.5 text-xs text-white placeholder-transparent focus:outline-none transition-all duration-300"
                    />
                    <label
                      htmlFor="review_name"
                      className="absolute left-3.5 top-1.5 text-[9px] font-display font-bold text-[#cb9e53] uppercase tracking-wider transition-all duration-300 pointer-events-none origin-[0] transform
                                 peer-placeholder-shown:text-xs peer-placeholder-shown:text-[#ead8b0]/50 peer-placeholder-shown:top-3.5
                                 peer-focus:text-[9px] peer-focus:text-[#cb9e53] peer-focus:top-1.5"
                    >
                      Your Name *
                    </label>
                  </div>

                  {/* Designation */}
                  <div className="relative">
                    <input
                      type="text"
                      id="review_designation"
                      placeholder="Professional Designation / City"
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value)}
                      className="peer w-full bg-[#0c0905] border border-[#cb9e53]/20 focus:border-[#cb9e53] rounded pt-6 pb-2 px-3.5 text-xs text-white placeholder-transparent focus:outline-none transition-all duration-300"
                    />
                    <label
                      htmlFor="review_designation"
                      className="absolute left-3.5 top-1.5 text-[9px] font-display font-bold text-[#cb9e53] uppercase tracking-wider transition-all duration-300 pointer-events-none origin-[0] transform
                                 peer-placeholder-shown:text-xs peer-placeholder-shown:text-[#ead8b0]/50 peer-placeholder-shown:top-3.5
                                 peer-focus:text-[9px] peer-focus:text-[#cb9e53] peer-focus:top-1.5"
                    >
                      Professional Designation / City
                    </label>
                  </div>
                </div>

                {/* Comment */}
                <div className="relative">
                  <textarea
                    rows={4}
                    required
                    id="review_comment"
                    placeholder="Your Culinary Review Comments *"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="peer w-full bg-[#0c0905] border border-[#cb9e53]/20 focus:border-[#cb9e53] rounded pt-6 pb-2 px-3.5 text-xs text-white placeholder-transparent focus:outline-none resize-none transition-all duration-300"
                  />
                  <label
                    htmlFor="review_comment"
                    className="absolute left-3.5 top-1.5 text-[9px] font-display font-bold text-[#cb9e53] uppercase tracking-wider transition-all duration-300 pointer-events-none origin-[0] transform
                               peer-placeholder-shown:text-xs peer-placeholder-shown:text-[#ead8b0]/50 peer-placeholder-shown:top-3.5
                               peer-focus:text-[9px] peer-focus:text-[#cb9e53] peer-focus:top-1.5"
                  >
                    Your Culinary Review Comments *
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#cb9e53] text-[#0c0905] rounded font-display font-bold text-xs uppercase tracking-widest shadow-lg transition-colors cursor-pointer"
                >
                  {isSubmitting ? 'Verifying Review Authenticity...' : 'Publish to Public Guestbook'}
                </button>
              </form>
            )}
          </div>
        )}

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#161009] p-6 sm:p-8 rounded-xl border border-[#cb9e53]/15 flex flex-col justify-between hover:border-[#cb9e53]/35 transition-all duration-300"
            >
              <div className="space-y-4">
                {/* Stars list */}
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-4 h-4 ${
                        idx < rev.rating
                          ? 'text-[#cb9e53] fill-current'
                          : 'text-gray-800 fill-none'
                      }`}
                    />
                  ))}
                </div>

                {/* Comment quote */}
                <p className="font-sans text-xs text-[#ead8b0]/85 italic leading-relaxed text-left">
                  "{rev.comment}"
                </p>
              </div>

              {/* Reviewer signature info */}
              <div className="pt-6 mt-6 border-t border-[#cb9e53]/10 flex justify-between items-end">
                <div className="text-left">
                  <h4 className="font-display text-xs font-bold text-white tracking-wide">
                    {rev.name}
                  </h4>
                  <span className="font-serif italic text-[10px] text-[#cb9e53] block mt-0.5">
                    {rev.designation}
                  </span>
                </div>
                
                {/* Stamp verify */}
                <span className="font-mono text-[9px] text-emerald-400 font-bold bg-emerald-950/40 border border-emerald-500/20 px-2 py-0.5 rounded flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  VERIFIED
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
