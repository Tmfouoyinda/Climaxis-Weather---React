// React import not required with new JSX transform
import SearchBar from './components/SearchBar'
import { useWeather } from './hooks/useWeather'
import TemperatureToggle from './components/TemperatureToggle'
import LoadingSpinner from './components/LoadingSpinner'
import ErrorMessage from './components/ErrorMessage'
import WeatherCard from './components/WeatherCard'
import WeatherForcecast from './components/WeatherForcecast'


const App = () => {
  const {
    currentWeather,
        forecast,
        loading,
        error,
        fetchWeatherByCity,
        fetchWeatherByLocation,
        toggleUnit,
        unit } = useWeather();

        const handleRetry = () => {
          if(currentWeather) {
            fetchWeatherByCity(currentWeather.name);
          } else {
            fetchWeatherByCity('New York');
          }
        }



  return (
    <>
      <div className="min-h-screen relative overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/31575663/pexels-photo-31575663.jpeg')",
          }}
        />

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-linear-to-r from-blue-900/40 via-purple-50/30 to-indigo-900/40">
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className='relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 min-h-screen'>
          <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-2xl tracking-tight">
              Climaxis <span className='text-fuchsia-800 font-bold'>Weather</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
              Des prévisions précises, des données fiables, une longueur d’avance sur la météo.
            </p>
          </div>

          <div className='flex flex-col lg:flex-row items-center justify-center space-y-6 lg:space-y-0 lg:space-x-6 mb-12 '>
            <SearchBar 
            onSearch={fetchWeatherByCity} 
            onLocationSearch={fetchWeatherByLocation}
            loading={loading}
            />
            <TemperatureToggle unit={unit} onToggle={toggleUnit} />
          </div>
        </div>

        {/* Main content */}

        <div className='space-y-8'>
          {/* Conditional rendering */}

          {loading && (
            <div className='flex justify-center' >
            <div className='bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8'>
              <LoadingSpinner />
              <p className='text-white/80 text-center mt-4 font-medium'>
              Fetching latest weather data........
                </p>
            </div>
          </div>
          ) }


          {/* Conditional rendering */}
          {error && !loading && (
            <div className='max-w-2xl mx-auto'>
            <ErrorMessage message={error} onRetry={handleRetry} />
          </div>
          )}

          {currentWeather && !loading && (
            <div className='grid grid-cols-1 xl:grid-cols-3 gap-8'>
            <div className='xl:col-span-2'>
              <WeatherCard weather={currentWeather} unit={unit} />
            </div>

            <div className='xl:col-span-1'>
              {forecast && <WeatherForcecast  forecast={forecast} unit={unit} />}
            </div>
          </div>
          )}
          
        </div>
        </div>
      </div>
    </>
  )
}

export default App
