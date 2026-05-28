import { Route, Routes } from "react-router-dom"
import Footer from "./components/shared/Footer"
import Header from "./components/shared/Header"
import Home from "./pages/Home"
import Movies from "./pages/Movies"
import MovieDetails from "./pages/MovieDetails"
import Profile from "./pages/Profile"

function App() {

  return (
    <>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/profile" element={<Profile/>}/>
            <Route path="/movies" element={<Movies/>}/>
            <Route path="/movies/:movieId" element={<MovieDetails/>}/>
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
