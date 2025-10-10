'use client'

import { useState } from "react";
import SubmitMessage from "../submitMessage";

export default function ReviewModal({ movie, isOpen, onClose, onSubmit }) {
    const [feedback, setFeedback] = useState("");
    const [showSubmitMessage, setShowSubmitMessage] = useState(false);

    if (!isOpen || !movie) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({
            movie,
            feedback: feedback,
            timestamp: new Date().toISOString()
        });
        
        setShowSubmitMessage(true);
            setTimeout(() => {
            setShowSubmitMessage(false);
            setFeedback("");
            onClose();
        }, 2000);
    };

    const handleClose = () => {
        setFeedback("");
        onClose();
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center py-6 px-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
            <div>
                <button
                    onClick={handleClose}
                    className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-gray-800/80 hover:bg-red-600 text-gray-300 hover:text-white transition-all duration-200 shadow-lg"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div>
                        <textarea
                            id="feedback"
                            value={feedback}
                            onChange={(e) => setFeedback(e.target.value)}
                            placeholder="Share your thoughts about this movie..."
                            rows={6}
                            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 resize-none"
                        />
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button
                            type="submit"
                            className="flex-1 px-6 py-3 text-base font-semibold rounded-lg bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-green-500/50"
                        >
                            Submit Review
                        </button>
                    </div>
                </form>
            </div>
            
            {showSubmitMessage && <SubmitMessage />}
        </div>
    );
}
