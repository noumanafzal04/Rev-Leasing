import React from 'react'
import VerticalLinBarChart from "../../../ui/VerticalLinBarChart.jsx";

const data = [
    {
        name: 'Enhanced Phone Tour',
        value: 52,
    },
    {
        name: 'Onsite Tour',
        value: 92,
    },
];

const styles = {
    barSize: 110,
    height: 270,
}

export default function PeopleChart() {
    return (
         <div className='overflow-x-scroll scrollbar-hide'>
             <div className='w-[600px] sm:w-[calc(100%-10px)] pe-3'>
                <VerticalLinBarChart data={data} title='People' styles={styles}/>
             </div>
        </div>
    )
}
