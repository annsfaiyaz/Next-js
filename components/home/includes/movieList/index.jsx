'use client'

import MovieItem from '../movieItem';
import PaginationControls from '../paginationControls';
import { usePagination } from '../../../../context/PaginationContext';

export default function MovieList() {
    const {
        currentItems,
        totalItems,
        itemsPerPage,
    } = usePagination();

    return (
        <div className='p-16'>
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
                {currentItems && currentItems.length > 0 ? (
                    currentItems.map((movie) => (
                        <MovieItem 
                            key={movie.id} 
                            productData={movie} 
                        />
                    ))
                ) : (
                    <p className="text-center text-gray-500 col-span-full">
                        No movies available at the moment.
                    </p>
                )}
            </div>

            {totalItems > itemsPerPage && <PaginationControls />}
        </div>
    );
}