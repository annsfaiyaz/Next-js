'use client'

import { usePagination } from '../../../../context/PaginationContext';

export default function PaginationControls() {
    const {
        totalPages,
        goToNextPage,
        goToPreviousPage,
        goToPage,
    } = usePagination();

    return (
        <div className="mt-12 flex justify-center items-center gap-2">
            
            <button onClick={goToPreviousPage}>Previous</button>

            <div className="flex gap-2">
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => {

                    return (
                        <button
                            key={pageNumber}
                            onClick={() => goToPage(pageNumber)}
                        >
                            {pageNumber}
                        </button>
                    );
                })}
            </div>

            <button onClick={goToNextPage}>Next</button>
        </div>
    );
}
