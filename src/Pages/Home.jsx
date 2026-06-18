import { useEffect } from "react"
import { Link } from "react-router-dom"
import { moviesData } from "../Data/moviesData"
import MovieCard from "../Components/MovieCard"
import "./Home.css"

const Home = ({ addFavourite }) => {

    useEffect(() => {
        document.title = "MovieApp - Home"
    }, [])

    const featured = moviesData.slice(0, 4)

    return (
        <div className="home">

            {/* HERO WITH BACKGROUND IMAGE */}
            <section
                className="home-hero"
                style={{
                    backgroundImage: "url('/images/hero.jpg')"
                }}
            >
                {/* DARK OVERLAY */}
                <div className="home-hero-overlay"></div>

                <div className="home-hero-content">
                    <p className="home-hero-tag">
                        Welcome to MovieApp
                    </p>
                    <h1 className="home-hero-title">
                        Discover Your Next
                        <span> Favourite Movie</span>
                    </h1>
                    <p className="home-hero-subtitle">
                        Browse thousands of movies,
                        filter by genre and save
                        your favourites all in one place.
                    </p>
                    <Link to="/movies" className="home-hero-btn">
                        Browse Movies
                    </Link>
                </div>
            </section>

            {/* FEATURED MOVIES */}
            <section className="home-featured">
                <h2 className="home-section-title">
                    Featured Movies
                </h2>
                <div className="home-grid">
                    {featured.map((movie) => (
                        <MovieCard
                            key={movie.id}
                            movie={movie}
                            addFavourite={addFavourite}
                            favourites={[]}
                        />
                    ))}
                </div>
            </section>

        </div>
    )
}

export default Home