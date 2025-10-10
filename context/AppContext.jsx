'use client'

import { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [myList, setMyList] = useState([]);
    const [reviews, setReviews] = useState([]);

    const addToList = (movie) => {
        if (!myList.find((m) => m.id === movie.id)) {
            setMyList([...myList, movie]);
        }
    };

    const addToReview = (reviewData) => {
        setReviews([...reviews, reviewData]);
    };


    return (
        <AppContext.Provider value={{ myList, addToList, reviews, addToReview }}>
            {children}
        </AppContext.Provider>
    );
}
