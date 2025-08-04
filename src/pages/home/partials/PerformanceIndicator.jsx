import React from 'react'
import IndicatorCard from "../../../ui/IndicatorCard.jsx";

export default function PerformanceIndicator({title, data, id}) {
    return (
        <div id={id}>
            <h2 className='text-white px-4 py-3 rounded-t-2xl border border-dark-silver bg-dark-silver font-medium text-sm flex xs:text-base md:text-lg lg:text-xl'>
                {title}
            </h2>

            <div className='border border-black/20 rounded-b-2xl'>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3'>
                    {data.map((item, index) => (
                        <IndicatorCard key={index} index={index} data={item} />
                    ))}
                </div>
            </div>
        </div>
    )
}
