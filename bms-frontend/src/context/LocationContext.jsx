import { createContext , useState , useEffect, useContext } from "react";

const LocationContext = createContext();

export const LocationProvider = ({ children }) => {
    const [location, setLocation] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchLocation = async (latitude , longitude) => {
            try{
                const response = await fetch(
                    `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
                );
                const data = await response.json();
                const userLocation = data?.address?.city;
                setLocation(userLocation);
            }catch(err){
                setError("Failed to fetch location");
            }finally{
                setLoading(false);
            }
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                fetchLocation(latitude, longitude);
            },
            (err) => {
                setError("Unable to retrieve location");
                setLoading(false);
            }
        )
    }, []);

    return (
        <LocationContext.Provider value={{ location, loading, error }}>
            {children}
        </LocationContext.Provider>
    );

}

export const useLocation = () => useContext(LocationContext);