import { useState, useEffect } from "react"
import { moviesData } from "../Data/moviesData"
import MovieCard from "../Components/MovieCard"
import "./Movies.css"

const genres = [
    "All",
    "Action",
    "Thriller",
    "Comedy",
    "Horror",
    "Romance",
    "Sci-Fi",
    "Drama",
    "Adventure"
]

const Movies = ({ addFavourite, favourites }) => {

    const [search, setSearch] = useState("")
    const [activeGenre, setActiveGenre] = useState("All")

    useEffect(() => {
        document.title = "MovieApp - Movies"
    }, [])

    const filtered = moviesData.filter((movie) => {

        const matchesSearch = movie.title
            .toLowerCase()
            .includes(search.toLowerCase())

        const matchesGenre = activeGenre === "All"
            ? true
            : movie.genre === activeGenre

        return matchesSearch && matchesGenre
    })

    return (
        <div className="movies-page">

            <h1 className="movies-title">All Movies</h1>

            <input
                type="text"
                placeholder="Search movies..."
                className="movies-search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="movies-genres">
                {genres.map((genre) => (
                    <button
                        key={genre}
                        className={`genre-btn 
                            ${activeGenre === genre
                                ? "genre-btn-active"
                                : ""}`}
                        onClick={() => setActiveGenre(genre)}
                    >
                        {genre}
                    </button>
                ))}
            </div>

            <p className="movies-count">
                {filtered.length} movies found
            </p>

            <div className="movies-grid">
                {filtered.map((movie) => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        addFavourite={addFavourite}
                        favourites={favourites}
                    />
                ))}
            </div>

            {filtered.length === 0 && (
                <p className="movies-empty">
                    No movies found
                </p>
            )}

        </div>
    )
}

export default Movies