import React from 'react'
import SharpAreaChart from "../../../ui/SharpAreaChart.jsx";

import periodIcon from "../../../assets/icons/period-averge.svg";
import userLead from "../../../assets/icons/user-filter.svg";
import searchPerson from "../../../assets/icons/search-person.svg";

const data = [
    {
        value: 1.0
    },
    {
        name: 'Jan',
        value: 1.4
    },
    {
        name: 'Feb',
        value: 3.8
    },
    {
        name: 'Mar',
        value: 4.6
    },
    {
        name: 'Apr',
        value: 1.2
    },
    {
        name: 'May',
        value: 1.8
    },
    {
        name: 'Jun',
        value: 2.7
    },
    {
        name: 'Jul',
        value: 5.0
    },
    {
        name: 'Aug',
        value: 3.0
    },
    {
        name: 'Sep',
        value: 3.3
    },
    {
        name: 'Oct',
        value: 3.3
    },
    {
        name: 'Nov',
        value: 2.2
    },
    {name: 'Dec', value: 4.3},
    {value: 5.0}
];

const OnlineReputationData = [
    {
        icon: periodIcon,
        title: '24 Month Period Average',
        percent: '5.0'
    },
    {
        icon: userLead,
        title: 'Lead Conversion',
        percent: '5.0'
    },
    {
        icon: searchPerson,
        title: 'Prospect Conversion',
        percent: '5.0'
    }
];

const styles = {
    barSize: 180,
    height: 400
}

export default function OnlineReputation() {
    return (
        <div className='grid grid-cols-1 xl:grid-cols-2 gap-10'>
            <div>
                <div className="flex justify-start items-center flex-row gap-2 mb-4">
                    <span>
                          ⭐
                    </span>
                    <span
                        className="text-eerie-black text-xl  font-medium">
                          Google Reviews
                        </span>
                </div>
                <div className='overflow-hidden h-full'>
                    <div
                        className='pt-4 pe-4 h-full overflow-x-scroll scrollbar-hide'>
                        <div className='w-[600px] sm:w-[calc(100%-10px)] h-full'>
                            <SharpAreaChart data={data} styles={styles}/>
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <h2 className='text-white px-4 py-3 rounded-t-2xl border border-dark-silver bg-dark-silver font-medium text-sm flex xs:text-base md:text-lg lg:text-xl'>
                    Overall Observations
                </h2>

                <div className='border border-black/20 rounded-b-2xl'>

                    <div className='grid grid-cols-1 md:grid-cols-2'>
                    {OnlineReputationData.map((item, index) => (
                            <div key={index}
                                 className={`p-5 border-b border-black/20 md:border-r ${index === 2 ? 'md:border-r-0' : ''} ${index === OnlineReputationData.length - 1 ? 'col-span-1 md:col-span-3 md:border-r-0 border-b-0' : ''}`}>
                                <img src={item.icon} alt={item.title} className='size-12'/>

                                <p className='mt-6 mb-8 text-black font-normal text-sm'>{item.title}</p>
                                <div className='flex gap-1 items-end'>
                                    <span
                                        className='text-eerie-black font-medium text-2xl lg:text-3xl'>{item.percent}
                                        <span className='text-black/40 font-normal text-sm sm:text-base ms-1'>%</span>
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </div>
    )
}
