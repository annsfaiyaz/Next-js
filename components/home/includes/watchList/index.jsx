'use client'

import { AppContext } from "../../../../context/AppContext";
import { useContext } from "react";
import MovieList from "../movieList";

export default function MyList() {
    const { myList, addToList } = useContext(AppContext);

    return (
        <section className="p-6">
            <h2 className="text-xl font-bold mb-4">🎬 Your Movie List</h2>
            <MovieList data={myList} addToList={addToList} />
        </section>
    );
}
