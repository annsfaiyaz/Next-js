'use client'

import { useRouter } from "next/navigation";

export default function Navbar() {
    const router = useRouter();

    return (
        <nav className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border-b border-gray-800 animate-fadeIn">
            <div className="flex flex-row justify-between items-center px-8 md:px-16 py-4 max-w-7xl mx-auto">
                {/* Netflix Logo */}
                <button 
                    onClick={() => router.push("/")}
                    className="group cursor-pointer"
                >
                    <h1 className="text-3xl font-black text-[#E50914] tracking-tight transform transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_8px_rgba(229,9,20,0.5)]">
                        NETFLIX
                    </h1>
                </button>

                {/* Navigation Buttons */}
                <div className="flex flex-row gap-6 text-base">
                    <button
                        onClick={() => router.push("/my-list")}
                        className="relative px-4 py-2 text-white font-medium transition-all duration-300 hover:text-[#E50914] group"
                    >
                        <span className="relative z-10">My List</span>
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E50914] transition-all duration-300 group-hover:w-full"></span>
                    </button>

                    <button
                        onClick={() => router.push("/review")}
                        className="relative px-4 py-2 text-white font-medium transition-all duration-300 hover:text-[#E50914] group"
                    >
                        <span className="relative z-10">Reviews</span>
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E50914] transition-all duration-300 group-hover:w-full"></span>
                    </button>
                </div>
            </div>

            <style jsx>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.5s ease-out;
                }
            `}</style>
        </nav>
    )
}