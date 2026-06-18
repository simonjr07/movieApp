import { Link } from "react-router-dom"
import "./MovieCard.css"

const MovieCard = ({ movie, addFavourite, favourites }) => {

    const isFavourite = favourites && 
        favourites.find((fav) => fav.id === movie.id)

    return (
        <div className="movie-card">

            <Link to={`/movie/${movie.id}`}>
                <div className="movie-card-img-wrapper">
                    <img
                        src={movie.image}
                        alt={movie.title}
                        className="movie-card-img"
                    />
                    <span className="movie-card-genre">
                        {movie.genre}
                    </span>
                </div>
            </Link>

            <div className="movie-card-info">
                <h3 className="movie-card-title">
                    {movie.title}
                </h3>
                <div className="movie-card-meta">
                    <span>⭐ {movie.rating}</span>
                    <span>{movie.year}</span>
                    <span>{movie.duration}</span>
                </div>
                <button
                    className={`movie-card-btn 
                        ${isFavourite 
                            ? "movie-card-btn-active" 
                            : ""}`}
                    onClick={() => addFavourite(movie)}
                >
                    {isFavourite 
                        ? "Added to Favourites" 
                        : "Add to Favourites"}
                </button>
            </div>

        </div>
    )
}

export default MovieCard