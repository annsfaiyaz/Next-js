'use client'

import MovieList from "./includes/movieList";
import { PaginationProvider } from "../../context/PaginationContext";
import Filter from "./includes/filter";

export default function Home({ data }) {
    return (
        <section>
            <PaginationProvider data={data} itemsPerPage={10}>
                <Filter />
                <MovieList />
            </PaginationProvider>
        </section>
    );
}