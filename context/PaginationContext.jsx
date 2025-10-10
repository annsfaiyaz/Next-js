'use client'

import { createContext, useState, useContext } from 'react';

const PaginationContext = createContext();

export const usePagination = () => {
    const context = useContext(PaginationContext);
    return context;
};

export const PaginationProvider = ({ children, data, itemsPerPage = 10 }) => {
    const [currentPage, setCurrentPage] = useState(1);

    const totalItems = data.length;
    // console.log(totalItems);

    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentItems = data?.slice(startIndex, endIndex) || [];
    // console.log(currentItems);


    const goToNextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        }
    };

    const goToPreviousPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    const goToPage = (pageNumber) => {
        if (pageNumber >= 1 && pageNumber <= totalPages) {
            setCurrentPage(pageNumber);
        }
    };

    const value = {
        currentItems,
        totalPages,
        totalItems,
        itemsPerPage,
        goToNextPage,
        goToPreviousPage,
        goToPage,

    };

    return (
        <PaginationContext.Provider value={value}>
            {children}
        </PaginationContext.Provider>
    );
};
