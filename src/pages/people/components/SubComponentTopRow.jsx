import React from 'react'

export default function SubComponentTopRow({title}) {
    return (
        <div className='flex flex-col xl:flex-row justify-between my-8 xl:items-center gap-5 xl:gap-3'>
            <h3 className='text-eerie-black font-medium text-xl'>{title}</h3>

            <div className="flex justify-center xl:justify-start sm:items-center flex-col sm:flex-row gap-3 md:gap-8">
                <div className="flex justify-start items-center flex-row gap-1.5">
                    <div className="w-[12px] h-[12px] bg-blue-jeans rounded"></div>
                    <span
                        className="text-eerie-black/50 text-sm font-medium">
                      Subject Property
                    </span>
                </div>
                <div className="flex justify-start items-center flex-row gap-1.5">
                    <div
                        className="w-[15px] h-[15px] flex justify-center items-center flex-col gap-3.5 bg-selective-yellow border-solid border-black/20 border rounded-[10px]"></div>
                    <span
                        className="text-eerie-black/50 text-sm font-medium">
                      Direct Competitors
                    </span>
                </div>
                <div className="flex justify-start items-center flex-row gap-1.5">
                    <div
                        className="w-[24px] h-[15px] flex justify-center items-center flex-col gap-3.5 bg-green-pantone border-solid border-black/20 border rounded-sm"></div>
                    <span
                        className="text-eerie-black/50 text-sm font-medium">
                      Benchmark Average
                    </span>
                </div>
            </div>
        </div>
    )
}
