import { useEffect } from "react"
import { Link } from "react-router-dom"
import "./Favourites.css"

const Favourites = ({ favourites, removeFavourite }) => {

    useEffect(() => {
        document.title = "MovieApp - Favourites"
    }, [])

    return (
        <div className="fav-page">

            <h1 className="fav-title">
                My Favourites
            </h1>

            {favourites.length === 0 ? (
                <div className="fav-empty">
                    <p>You have no favourite movies yet</p>
                    <Link to="/movies" className="fav-link">
                        Browse Movies
                    </Link>
                </div>
            ) : (
                <div className="fav-grid">
                    {favourites.map((movie) => (
                        <div 
                            key={movie.id} 
                            className="fav-card"
                        >
                            <Link to={`/movie/${movie.id}`}>
                                <img
                                    src={movie.image}
                                    alt={movie.title}
                                    className="fav-img"
                                />
                            </Link>

                            <div className="fav-info">
                                <span className="fav-genre">
                                    {movie.genre}
                                </span>
                                <h3 className="fav-movie-title">
                                    {movie.title}
                                </h3>
                                <div className="fav-meta">
                                    <span>⭐ {movie.rating}</span>
                                    <span>{movie.year}</span>
                                </div>
                                <button
                                    className="fav-remove-btn"
                                    onClick={() => 
                                        removeFavourite(movie.id)
                                    }
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

        </div>
    )
}

export default Favourites