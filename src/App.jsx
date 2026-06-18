import { useState } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./Components/Navbar"
import Home from "./Pages/Home"
import Movies from "./Pages/Movies"
import MovieDetail from "./Pages/MovieDetail"
import Favourites from "./Pages/Favourites"
import "./App.css"

function App() {

    const [favourites, setFavourites] = useState([])

    const addFavourite = (movie) => {
        const exists = favourites.find(
            (fav) => fav.id === movie.id
        )
        if (!exists) {
            setFavourites([...favourites, movie])
        }
    }

    const removeFavourite = (id) => {
        setFavourites(
            favourites.filter((fav) => fav.id !== id)
        )
    }

    return (
        <BrowserRouter>
            <Navbar favourites={favourites} />
            <Routes>
                <Route 
                    path="/" 
                    element={
                        <Home 
                            addFavourite={addFavourite}
                        />
                    } 
                />
                <Route 
                    path="/movies" 
                    element={
                        <Movies 
                            addFavourite={addFavourite}
                            favourites={favourites}
                        />
                    } 
                />
                <Route 
                    path="/movie/:id" 
                    element={
                        <MovieDetail 
                            addFavourite={addFavourite}
                            favourites={favourites}
                        />
                    } 
                />
                <Route 
                    path="/favourites" 
                    element={
                        <Favourites 
                            favourites={favourites}
                            removeFavourite={removeFavourite}
                        />
                    } 
                />
            </Routes>
        </BrowserRouter>
    )
}

export default App