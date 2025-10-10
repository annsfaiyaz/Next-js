'use client'

import { AppContext } from "../../../../context/AppContext";
import { useContext } from "react";
import Image from "next/image";

export default function ReviewList() {
    const { reviews } = useContext(AppContext);


    return (
        <section className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black p-6">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">📝 My Reviews</h1>
                    <p className="text-gray-400">Your thoughts and ratings on movies you've watched</p>
                </div>

                {reviews.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <div className="text-6xl mb-4">🎬</div>
                        <h2 className="text-2xl font-bold text-gray-400 mb-2">No reviews yet</h2>
                        <p className="text-gray-500">Start reviewing movies to see them here!</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {reviews.map((review, index) => (
                            <div
                                key={review.movie.id || index}
                                className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl overflow-hidden shadow-xl border border-gray-700 hover:border-green-900/50 transition-all duration-300 hover:shadow-green-900/20"
                            >
                                <div className="md:flex">
                                    {/* Movie Poster */}
                                    <div className="md:w-64 h-64 md:h-auto relative flex-shrink-0">
                                        <Image
                                            src={review.movie.primaryImage || "https://via.placeholder.com/400x600?text=No+Image"}
                                            alt={review.movie.primaryTitle}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>

                                    {/* Review Content */}
                                    <div className="flex-1 p-6 space-y-4">
                                        {/* Movie Title and Info */}
                                        <div>
                                            <h2 className="text-3xl font-bold text-white mb-2">
                                                {review.movie.primaryTitle}
                                            </h2>
                                            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                                                <span className="flex items-center gap-1">
                                                    <span className="text-yellow-400">★</span>
                                                    {review.movie.averageRating || "N/A"} IMDb Rating
                                                </span>
                                                <span>{review.movie.releaseDate}</span>
                                                {review.movie.genres && review.movie.genres.length > 0 && (
                                                    <div className="flex gap-2">
                                                        {review.movie.genres.slice(0, 3).map((genre, i) => (
                                                            <span
                                                                key={i}
                                                                className="px-2 py-1 bg-red-600/30 text-red-400 rounded text-xs"
                                                            >
                                                                {genre}
                                                            </span>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>


                                        {/* Review Feedback */}
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-300 mb-2">Your Review:</h3>
                                            <p className="text-gray-300 leading-relaxed bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                                                {review.feedback}
                                            </p>
                                        </div>

                                        {/* Timestamp */}
                                        <div className="text-right pt-4 border-t border-gray-700">
                                            {review.movie.url && (
                                                <a
                                                    href={review.movie.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="px-4 py-2 text-sm font-semibold rounded-lg bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white transition-all duration-200"
                                                >
                                                    View on IMDb
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
