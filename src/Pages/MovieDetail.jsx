import { useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { moviesData } from "../Data/moviesData"
import "./MovieDetail.css"

const MovieDetail = ({ addFavourite, favourites }) => {

    const { id } = useParams()
    const navigate = useNavigate()

    const movie = moviesData.find(
        (m) => m.id === parseInt(id)
    )

    useEffect(() => {
        if (movie) {
            document.title = `MovieApp - ${movie.title}`
        }
    }, [movie])

    if (!movie) {
        return (
            <div className="detail-loading">
                <p>Movie not found</p>
            </div>
        )
    }

    const isFavourite = favourites.find(
        (fav) => fav.id === movie.id
    )

    return (
        <div className="detail-page">

            <button
                className="detail-back"
                onClick={() => navigate(-1)}
            >
                Back
            </button>

            <div className="detail-wrapper">

                <img
                    src={movie.image}
                    alt={movie.title}
                    className="detail-img"
                />

                <div className="detail-info">

                    <span className="detail-genre">
                        {movie.genre}
                    </span>

                    <h1 className="detail-title">
                        {movie.title}
                    </h1>

                    <div className="detail-meta">
                        <span>⭐ {movie.rating}</span>
                        <span>{movie.year}</span>
                        <span>{movie.duration}</span>
                    </div>

                    <p className="detail-description">
                        {movie.description}
                    </p>

                    <div className="detail-credits">
                        <p>
                            <strong>Director: </strong>
                            {movie.director}
                        </p>
                        <p>
                            <strong>Cast: </strong>
                            {movie.cast}
                        </p>
                    </div>

                    <button
                        className={`detail-btn 
                            ${isFavourite
                                ? "detail-btn-active"
                                : ""}`}
                        onClick={() => addFavourite(movie)}
                    >
                        {isFavourite
                            ? "Added to Favourites"
                            : "Add to Favourites"}
                    </button>

                </div>
            </div>
        </div>
    )
}

export default MovieDetail