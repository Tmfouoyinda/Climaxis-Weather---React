// React import not required with new JSX transform

function LoadingSpinner() {
    return (
        <>
            <div className='flex justify-center items-center p-12 mt-28'>
                <div className='relative w-20 h-20'>
                    <div className='absolute inset-0 border-4 border-white/20 rounded-full animate-spin border-t-blue-200/80'></div>

                    <div className='absolute inset-2 border-4 border-blue-200/30 rounded-full animate-ping border-t-blue-200/80'></div>

                    <div className='absolute inset-0 flex items-center justify-center'>
                        <div className='w-3 h-3 bg-white/60 rounded-full animate-pulse'></div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default LoadingSpinner
