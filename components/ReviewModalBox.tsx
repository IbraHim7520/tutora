"use client"
import React, { useState } from "react";
import { Star, X, Loader2, Send } from "lucide-react";

interface ReviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    sessionTitle: string;
    isSubmitting: boolean;
    onSubmit: (rating: number, comment: string) => void;
}

const ReviewModal = ({ isOpen, onClose, sessionTitle, isSubmitting, onSubmit }: ReviewModalProps) => {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [comment, setComment] = useState("");

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">

                {/* Header */}
                <div className="flex justify-between items-center p-5 border-b">
                    <h2 className="text-xl font-bold text-gray-800">Rate Session</h2>
                    <button onClick={onClose} disabled={isSubmitting} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
                        <X size={20} className="text-gray-500" />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    <div className="text-center">
                        <p className="text-sm text-gray-500 mb-2">How was your experience with</p>
                        <h3 className="font-semibold text-gray-900">{sessionTitle}</h3>
                    </div>

                    {/* Star Selection */}
                    <div className="flex justify-center gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                className="transition-transform active:scale-90"
                                onMouseEnter={() => setHover(star)}
                                onMouseLeave={() => setHover(0)}
                                onClick={() => setRating(star)}
                            >
                                <Star
                                    size={36}
                                    className={`transition-colors ${(hover || rating) >= star ? "fill-amber-400 text-amber-400" : "text-gray-200"
                                        }`}
                                />
                            </button>
                        ))}
                    </div>

                    {/* Comment Box */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Your Feedback</label>
                        <textarea
                            className="w-full h-32 p-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none resize-none text-sm"
                            placeholder="Share what you liked or what could be improved..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3">
                        <button
                            onClick={() => onSubmit(rating, comment)}
                            disabled={isSubmitting || rating === 0}
                            className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-lg shadow-indigo-100"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 size={18} className="animate-spin" />
                                    Submitting...
                                </>
                            ) : (
                                <>
                                    <Send size={18} />
                                    Submit Review
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReviewModal;