export const getWeatherIcon = (weather) => {
    const iconMap = {
        Clear : 'Sun',
        Clouds : 'Cloud',
        Rain: 'CloudRain',
        Drizzle: 'CloudDrizzle',
        Thunderstorm: 'CloudLightning',
        Snow: 'CloudSnow',
        Mist: 'CloudFog',
        Fog: 'CloudFog',
        Haze: 'CloudFog',
        Dust: 'Wind',
        Sand : 'Wind',
        Ash : 'Wind',
        Squall : 'Wind',
        Tornado : 'Tornado',
    };

    return iconMap[weather.main] || 'Cloud';
};


export const formatTemperature = (temp, unit) => {
    if(unit === "F") {
        return Math.round((temp * 9/5) + 32);
    }
    return Math.round(temp);
};


export const formatTime = (timestemp) => {
    return new Date(timestemp * 1000).toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
    });
};

export const formatDate = (timestemp) => {
    return new Date(timestemp * 1000).toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
    });
};

export const getWindDirection = (deg) => {
    const directions = [
        'N', 
        'NNE', 
        'NE', 
        'ENE', 
        'E', 
        'ESE', 
        'SE', 
        'SSE', 
        'S', 
        'SSW', 
        'SW', 
        'WSW', 
        'W', 
        'WNW', 
        'NW', 
        'NNW'
    ];
    return directions[Math.round(deg / 22.5) % 16];
}