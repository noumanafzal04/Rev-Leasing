import React from 'react'

export default function IndicatorCard({data, index, secondData, evenCheck = false}) {
    const {title, value, icon} = data;

    return (
        <div
            className={`border-black/20 
                ${index === 0 ? secondData ? 'border-b sm:border-r sm:border-b-0' : 'sm:border-r border-b' : ''} 
                ${index === 1 ? secondData ? `${evenCheck ? '' : 'border-b'} sm:border-b-0 ${evenCheck ? 'sm:border-r-0' : 'sm:border-r'}` : 'sm:border-r-0 border-b md:border-r' : ''}
                ${index === 2 ? secondData ? 'border-b sm:border-b-0 sm:border-r' : evenCheck ? 'border-b sm:border-b-0 sm:border-r' : 'border-b sm:border-r md:border-r-0' : ''} 
                ${index === 3 ? secondData ? '' : evenCheck ? '' : 'border-b sm:border-r-0 md:border-r md:border-b-0' : ''}
                ${index === 4 ? 'border-b sm:border-b-0 sm:border-r' : ''}
                p-5 flex flex-col justify-between`}
        >
            <div className=''>
                <img src={icon} alt={title} className='size-12'/>
                <p className='mt-6 mb-8 text-black font-normal text-sm'>{title}</p>
            </div>

            <div className='flex gap-1 items-end'>
                <span className='text-eerie-black font-medium text-2xl lg:text-2xl 2xl:text-3xl'>{value}</span>
                {data?.total && <span className='text-eerie-black/50 font-medium text-sm mb-0.5'>/ {data.total}</span>}
            </div>
            {data.percent && (
                <div className='text-eerie-black font-medium text-2xl lg:text-2xl 2xl:text-3xl'>
                    {data.percent}<span className='text-black/40 font-normal text-sm sm:text-base ms-1'>%</span>
                </div>
            )}
        </div>
    )
}
