import React from 'react'
import {HiChevronDown} from "react-icons/hi2";

export default function PageHeading({ title, date }) {
    return (
        <div className='flex flex-col xs:flex-row justify-between xs:items-center gap-3 text-lg xs:text-xl md:text-2xl'>
            <h1 className='text-eerie-black font-semibold'>{title}</h1>
            <span className='px-3 py-2 rounded-lg cursor-pointer text-xs text-eerie-black font-normal border border-licorice/30 size-fit'>
                Report Prepared: {date}
            </span>
        </div>
    )
}
