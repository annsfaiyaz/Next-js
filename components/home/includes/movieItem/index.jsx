'use client'

import Image from "next/image"
import { useContext, useState } from "react";
import { AppContext } from "../../../../context/AppContext";
import ReviewModal from "../reviewList/reviewModal";

export default function MovieItem({ productData }) {

    const { addToList, addToReview } = useContext(AppContext);
    const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);


    return (
        <div className="group relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white rounded-xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-red-900/20 hover:-translate-y-2 transform transition-all duration-500 ease-out border border-gray-800 hover:border-red-900/50">

            <div className="relative w-full h-72 overflow-hidden">
                <Image
                    src={productData.primaryImage || "https://via.placeholder.com/400x600?text=No+Image"}
                    alt={productData.primaryTitle || "Movie Poster"}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    sizes="(max-width: 768px) 100vw, 
                           (max-width: 1200px) 50vw, 
                           25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>

                <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                    <span className="text-yellow-400 text-lg">★</span>
                    <span className="text-white font-bold text-sm">{productData.averageRating || "N/A"}</span>
                </div>

                <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
                    {productData.genres?.slice(0, 2).map((genre, index) => (
                        <span
                            key={index}
                            className="px-2 py-1 bg-red-600/80 backdrop-blur-sm text-xs font-semibold rounded-md shadow-md"
                        >
                            {genre}
                        </span>
                    ))}
                </div>
            </div>

            <div className="p-5 space-y-3">
                <h2 className="text-xl font-bold truncate group-hover:text-red-500 transition-colors duration-300">
                    {productData.primaryTitle}
                </h2>
                <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400 font-medium">
                        {productData.releaseDate || "N/A"}
                    </span>
                    <span className="text-gray-500 text-xs">
                        {productData.numVotes?.toLocaleString() || 0} votes
                    </span>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed line-clamp-2 min-h-[2.5rem]">
                    {productData.description || "No description available."}
                </p>
                <div className="pt-2 opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-20 overflow-hidden transition-all duration-500 ease-out space-y-2">
                    <div className="flex gap-2">
                        <button
                            onClick={() => addToList(productData)}
                            className="flex-1 px-4 py-2 text-sm font-semibold rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
                        >
                            + My List
                        </button>
                        <button
                            onClick={() => setIsReviewModalOpen(true)}
                            className="flex-1 px-4 py-2 text-sm font-semibold rounded-lg bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
                        >
                            Review
                        </button>
                    </div>
                    <a
                        href={productData.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full px-4 py-2.5 text-sm font-bold text-center rounded-lg bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-red-500/50"
                    >
                        ▶ Watch Now
                    </a>
                </div>
            </div>


            <ReviewModal
                movie={productData}
                isOpen={isReviewModalOpen}
                onClose={() => setIsReviewModalOpen(false)}
                onSubmit={addToReview}
            />
        </div>
    );
}
