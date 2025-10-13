'use client'

import { createContext, useState, useContext, useEffect } from 'react';

const PaginationContext = createContext();

export const usePagination = () => {
    const context = useContext(PaginationContext);
    return context;
};

export const PaginationProvider = ({ children, data, itemsPerPage = 10 }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedCategory, setSelectedCategory] = useState('all');

    // Filter data by category
    const filteredData = selectedCategory === 'all' 
        ? data 
        : data.filter(item => 
            item.genres?.some(genre => 
                genre.toLowerCase() === selectedCategory.toLowerCase()
            )
          );

    const totalItems = filteredData.length;
    // console.log(totalItems);

    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentItems = filteredData?.slice(startIndex, endIndex) || [];
    // console.log(currentItems);

    useEffect(() => {
        setCurrentPage(1);
    }, [selectedCategory]);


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
        selectedCategory,
        setSelectedCategory,
    };

    return (
        <PaginationContext.Provider value={value}>
            {children}
        </PaginationContext.Provider>
    );
};
