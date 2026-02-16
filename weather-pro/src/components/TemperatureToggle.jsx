

function TemperatureToggle({ onToggle, unit }) {
    return (
        <div className='bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-1 shadow-lg'>
            <div className='flex items-center'>
                <button 
                onClick={onToggle}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${unit === 'C' ? 'bg-white text-blue-600 shadow-lg transform scale-105' : ''}`}>
                    °C
                </button>
                <button 
                onClick={onToggle}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${unit === 'F' ? 'bg-white text-blue-600 shadow-lg transform scale-105' : ""}`}>
                    °F
                </button>
            </div>
        </div>
    )
}

export default TemperatureToggle
