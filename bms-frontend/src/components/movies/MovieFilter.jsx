import React from 'react'
import { languages } from '../../utils/constants'

const MovieFilter = () => {
  return (
    <div className="w-full md:w-1/4 p-4 rounded space-y-3">
        <h2 className="text-2xl font-semibold">Filter</h2>

        <div className="bg-white p-4 rounded-md">
            <div className="flex justify-between items-center mb-2">
                <span className="font-medium">Languages</span>
                <button className="text-sm text-[#f74362] hover:underline cursor-pointer">Clear</button>
            </div>
            <div className="flex flex-wrap gap-2">
                {
                    languages.map((language , i) => (
                        <span key={i} className="px-3 py-1 border border-gray-200 text-[#f74362] rounded text-sm cursor-pointer hover:bg-gray-100">{language}</span>
                    ))
                } 
            </div>
        </div>

        <div className="bg-white p-3 rounded">
            <div className="flex justify-between items-center mb-2">
                <span className="font-medium">Genres</span>
                <button className="text-sm text-[#f74362] hover:underline cursor-pointer">Clear</button>
            </div>
        </div>

        <div className="bg-white p-3 rounded">
            <div className="flex justify-between items-center mb-2">
                <span className="font-medium">Format</span>
                <button className="text-sm text-[#f74362] hover:underline cursor-pointer">Clear</button>
            </div>
        </div>

        <button className="w-full border border-[#f74362] text-[#f74362] py-1 rounded
         hover:bg-[#f74362] hover:text-white cursor-pointer transition duration-300">Browse by Cinemas</button>

      
    </div>
  )
}

export default MovieFilter
