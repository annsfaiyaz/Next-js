'use client'

import MovieList from "./includes/movieList";
import { PaginationProvider } from "../../context/PaginationContext";

export default function Home({ data }) {
    return (
        <section>
            <PaginationProvider data={data} itemsPerPage={10}>
                <MovieList />
            </PaginationProvider>
        </section>
    );
}