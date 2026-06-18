import { Link } from "react-router-dom"
import "./Navbar.css"

const Navbar = ({ favourites }) => {
    return (
        <nav className="navbar">

            <Link to="/" className="navbar-logo">
                <img
                    src="/images/favicon.png"
                    alt="MovieApp"
                    className="navbar-logo-img"
                />
                <span>MovieApp</span>
            </Link>

            <ul className="navbar-links">
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/movies">Movies</Link>
                </li>
                <li>
                    <Link to="/favourites">
                        Favourites
                        {favourites.length > 0 && (
                            <span className="navbar-badge">
                                {favourites.length}
                            </span>
                        )}
                    </Link>
                </li>
            </ul>

        </nav>
    )
}

export default Navbar