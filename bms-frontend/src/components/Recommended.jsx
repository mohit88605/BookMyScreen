import react from 'react'
import {movies} from '../utils/constants'

const Recommended = () => {
    return (
        <div className="w-full bg-white py-6">
            <div className="max-w-screen-xl mx-auto px-4">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-semibold">Recommended Movies</h2>
                    <span className="text-md text-red-500 cursor-pointer hover:underline">View All</span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {
                        movies.map((movie , i) => (
                            <div key={i} className="rounded overflow-hidden cursor-pointer hover:transform hover:scale-105 transition duration-300">
                                <div className="relative">
                                    <img src={movie.img} alt={movie.title} className="w-full h-[300px] object-cover"/>
                                </div>
                                <div className="bg-black text-white text-sm px-2 py-1 flex items-center justify-between">
                                    <span> ⭐ {movie.rating}/10</span>
                                    <span>{movie.votes} votes</span>
                                </div>
                                <div className="px-2 py-1">
                                    <h3 className="text-lg font-semibold">{movie.title}</h3>
                                    <p className="text-md text-gray-500">{movie.genre}</p>
                                </div>
                            </div>
                        ))
                    }
                    
                </div>

            </div>

        </div>
    )
}

export default Recommended