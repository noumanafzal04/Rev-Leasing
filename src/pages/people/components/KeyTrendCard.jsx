import React from 'react'
import IndicatorCard from "../../../ui/IndicatorCard.jsx";

export default function KeyTrendCard({title, data1, data2}) {
    return (
        <>
            <h2 className='text-white px-4 py-3 rounded-t-2xl border border-dark-silver bg-dark-silver font-medium text-sm flex xs:text-base md:text-lg lg:text-xl'>
                {title}
            </h2>

            <div className='border border-black/20 rounded-b-2xl'>
                <div className={`grid grid-cols-1 sm:grid-cols-2 ${data1.length === 4 ? 'md:grid-cols-2' : 'md:grid-cols-3'} `}>
                    {data1.map((item, index) => (
                        <IndicatorCard key={index} index={index} data={item} evenCheck={data1.length === 4} />
                    ))}
                </div>

                {data2 && (
                    <div className='border-t border-black/20'>
                        <div className={`grid grid-cols-1 sm:grid-cols-2 ${data2.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-4'} `}>
                            {data2.map((item, index) => (
                                <IndicatorCard key={index} index={index} data={item} secondData={true} evenCheck={data2.length === 2 } />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}
