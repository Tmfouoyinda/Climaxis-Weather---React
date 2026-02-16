import { 
    getWeatherForecast,
    getCurrentWeather,
    getCurrentWeatherByCoords
} from "../Services/WeatherApi";

import { useEffect, useState } from "react";

export const useWeather = () => {
    const [currentWeather, setCurrentWeather] = useState(null);
    const [forecast, setForecast] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [unit , setUnit] = useState('C');
    

    const fetchWeatherByCity = async (city) => {
        setLoading(true);
        setError(null);

        try {
            const [weatherData, forecastData] = await Promise.all([
                getCurrentWeather(city),
                getWeatherForecast(city)
            ])

            setCurrentWeather(weatherData);
            setForecast(forecastData);


        }catch(err) {
            setError(err instanceof Error ? err.message : 'Something went wrong');
        }
        finally {
            setLoading(false);
        }
    };


    const fetchWeatherByLocation = async () => {

        if(!navigator.geolocation) {
            setError('Geolocation is not supported by your browser.');
        }

        setLoading(true);
        setError(null);

        navigator.geolocation.getCurrentPosition(async (position) => {

            try {

                const { latitude, longitude } = position.coords;
                const weatherData = await getCurrentWeatherByCoords(latitude, longitude);
                setCurrentWeather(weatherData);

                const forecastData = await getWeatherForecast(weatherData.name);
                setForecast(forecastData);

            }catch(err) {
                setError(err instanceof Error ? err.message : 'Something went wrong');
            }
            finally {
                setLoading(false);
            }
        } , () => {
            setError("Unable to retrieve your location. Please allow location access.");
            setLoading(false);
        }
    )
    };

    const toggleUnit = () => {
        setUnit(unit === 'C' ? 'F' : 'C')
    }

    useEffect(() => {
        fetchWeatherByCity('Lyon');
    }, []) 

    return {
        currentWeather,
        forecast,
        loading,
        error,
        fetchWeatherByCity,
        fetchWeatherByLocation,
        toggleUnit,
        unit
    }
};

