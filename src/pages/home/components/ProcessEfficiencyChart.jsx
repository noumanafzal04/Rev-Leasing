import React from 'react'
import VerticalLinBarChart from "../../../ui/VerticalLinBarChart.jsx";

const data = [
    {
        name: 'Capture Efficiency',
        value: 52,
    },
    {
        name: 'Conversion Efficiency',
        value: 92,
    },
    {
        name: 'Follow Up Efficiency',
        value: 25,
    }
];

const styles = {
    barSize: 110,
    height: 270,
}

export default function ProcessEfficiencyChart() {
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
