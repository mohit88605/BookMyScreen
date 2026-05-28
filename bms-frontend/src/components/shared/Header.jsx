import React from 'react'
import mainLogo from '../../assets/main-icon.png'
import { FaSearch } from 'react-icons/fa' 
import { useLocation } from '../../context/LocationContext';
import map from '../../assets/pin.gif';
import { FaLocationDot } from "react-icons/fa6";

const Header = () => {

    const {location, loading, error} = useLocation();


    return (
        <div className="w-full text-sm bg-white shadow-md">
            {/* top navbar */}
            <div className="px-4 md:px-6 lg:px-8">
                <div className="max-w-screen-xl mx-auto flex items-center justify-between py-3">
                    {/* Left part */}
                    <div className="flex items-center space-x-4">
                        <img src={mainLogo} alt="BookMyScreen Logo" className="h-8 object-contain cursor-pointer" />
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search for movies, events, plays, sports and activities"
                                className="w-[400px] border border-gray-300 rounded py-2 px-4 text-sm outline-none"
                                />
                            <FaSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                        </div>
                    </div>
                    {/* Right part */}
                    <div className="flex items-center space-x-4">
                        <div className="text-sm font-medium cursor-pointer">
                            {loading && <img src={map} alt="loading..." className="w-10 h-10"/>}
                            {location && <p className='flex justify-center items-center'>{location} <FaLocationDot /> </p>}
                        </div>
                        <div className="bg-[#f84464] cursor-pointer text-white px-3 py-1.5 
                        rounded text-sm font-medium">Sign in</div>
                    </div>
                </div>

            </div>
            {/* bottom navbar */}
            <div className="bg-[#f2f2f2] px-4 md:px-6 lg:px-8">
                <div className="max-w-screen-xl mx-auto flex items-center justify-between space-x-6 py-2 text-gray-700">
                    <div className="flex items-center space-x-6" >
                        <span className="text-sm hover:text-red-500 cursor-pointer">Movies</span>
                        <span className="text-sm hover:text-red-500 cursor-pointer ml-6">Stream</span>
                        <span className="text-sm hover:text-red-500 cursor-pointer ml-6">Events</span>
                        <span className="text-sm hover:text-red-500 cursor-pointer ml-6">Plays</span>
                        <span className="text-sm hover:text-red-500 cursor-pointer ml-6">Sports</span>
                        <span className="text-sm hover:text-red-500 cursor-pointer ml-6">Activities</span>
                    </div>


                    <div className="itemq-center space-x-6 text-sm">
                        <span className="cursor-pointer hover:underline">List your shows</span>
                        <span className="cursor-pointer hover:underline">Corporates</span>
                        <span className="cursor-pointer hover:underline">Offers</span>   
                        <span className="cursor-pointer hover:underline">Gift cards</span>
                    </div>
                </div>


            </div>





        </div>

    )
}
export default Header