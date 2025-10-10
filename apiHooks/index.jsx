'use client'

import { useState, useEffect } from "react";

export default function useMovieData() {
    const [movieData, setMovieData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        const fetchMovieList = async () => {
            const options = {
                method: 'GET',
                headers: {
                    'x-rapidapi-key': 'fa6ed73b52mshb47fba24129362cp12b7b1jsn395d499d7677',
                    'x-rapidapi-host': 'imdb236.p.rapidapi.com',
                    'Content-Type': 'application/json',
                },
            };
            try {
                const response = await fetch('https://imdb236.p.rapidapi.com/api/imdb/cast/nm0000190/titles', options);
                const data = await response.json();
                setMovieData(data);
                setLoading(false);
            } catch (error) {
                setError(error);
                setLoading(false);
            };
        };
        fetchMovieList();
        }, []);

        return { movieData, loading, error };
}