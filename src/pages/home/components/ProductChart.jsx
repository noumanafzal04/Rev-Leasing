import React from 'react'
import VerticalLinBarChart from "../../../ui/VerticalLinBarChart.jsx";

const data = [
    {
        name: 'Onsite Product',
        value: 52,
    },
    {
        name: 'Web Presence',
        value: 92,
    },
    {
        name: 'Online Reputation',
        value: 25,
    }
];

const styles = {
    barSize: 110,
    height: 270,
}

export default function ProductChart() {
    return (
        <>
            <div className='overflow-x-scroll scrollbar-hide min-h-full'>
                <div className='w-[600px] sm:w-[calc(100%-10px)]  '>
                    <VerticalLinBarChart data={data} title='Process' styles={styles}/>
                </div>
            </div>
        </>
    )
}
