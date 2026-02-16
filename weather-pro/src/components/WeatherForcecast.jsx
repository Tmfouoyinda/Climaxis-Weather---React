// React import not required with new JSX transform
import { Calendar, Droplets, Cloud } from 'lucide-react'
import * as LucideIcons from 'lucide-react'
import { formatTemperature, formatDate, getWeatherIcon } from '../utils/WeatherUtils'

function WeatherForcecast({ forecast, unit }) {
    if (!forecast || !Array.isArray(forecast.list)) return null

    const dailyForecast = forecast.list.reduce((acc, item) => {
        const date = new Date(item.dt * 1000).toDateString()
        if (!acc[date]) acc[date] = item
        return acc
    }, {})

    const dailyItems = Object.values(dailyForecast).slice(0, 5)

    return (
        <>
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8">
                <div className="flex items-center space-x-4 mb-4">
                    <div className="p-3 bg-white/20 rounded-full">
                        <Calendar className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-semibold text-white">5 Day Forecast</h3>
                </div>

                <div className="space-y-4">
                    {dailyItems.map((item, index) => {
                        const IconName = getWeatherIcon(item.weather[0])
                        const IconComponent = LucideIcons[IconName] || Cloud

                        return (
                            <div
                                key={item.dt}
                                className="flex items-center justify-between p-5 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/15 group transition-all duration-300 border border-white/10"
                            >
                                <div className="flex items-center space-x-5 flex-1">
                                    <div className="text-white/90 group-hover:text-white transition-all transform group-hover:scale-110 duration-300">
                                        <IconComponent size={40} />
                                    </div>

                                    <div className="flex-1">
                                        <div className="text-white font-semibold text-lg">
                                            {index === 0 ? 'Today' : formatDate(item.dt)}
                                        </div>

                                        <div className="text-white/90 text-sm capitalize font-medium">
                                            {item.weather[0].description}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-6">
                                    <div className="flex items-center space-x-2 text-white/60">
                                        <Droplets className="w-4 h-4 text-blue-400" />
                                    </div>
                                    <span className="text-sm font-medium">{Math.round((item.pop || 0) * 100)}%</span>
                                </div>

                                <div className="text-right">
                                    <div className="text-white font-bold text-xl">
                                        {formatTemperature(item.main.temp_max, unit)}°
                                    </div>
                                    <div className="text-white text-sm font-medium">
                                        {formatTemperature(item.main.temp_min, unit)}°
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    )
}

export default WeatherForcecast
