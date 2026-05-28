import React from 'react'
import { allMovies, languages } from '../../utils/constants'
import MovieCard from './MovieCard'

const MovieList = () => {
  return (
    <div className="w-full md:w-3/4 p-4">
        <div className="flex flex-wrap gap-2 mb-4">
          {
            languages.map((language , i) => (
                <span key={i} className="px-3 py-1 border border-gray-200 text-[#f74362] 
                rounded text-sm cursor-pointer hover:bg-gray-100">{language}</span>
            ))
          }
        </div>
        <div className="flex justify-between items-center bg-white p-6 rounded mb-6">
            <h3 className="text-xl font-semibold">Coming Soon</h3>
            <a href="#" className="text-red-500 hover:underline text-sm font-medium">
                Explore Upcoming Movies <span className="text-red-500">&rarr;</span>
            </a>
        </div>

        <div className="flex flex-wrap gap-6">
            {
             allMovies.map((movie , i) => (
                <MovieCard key={i} movie={movie}/>
             ))
            }
        </div>
        
      
    </div>
  )
}

export default MovieList
