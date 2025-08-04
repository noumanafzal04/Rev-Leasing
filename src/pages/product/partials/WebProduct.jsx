import React from 'react'
import SimpleLineBarChart from "../../../ui/SimpleLineBarChart.jsx";
import OverallObservation from "../components/OverallObservation.jsx";

import resultSearchIcon from "../../../assets/icons/result-search-icon.svg";
import housePlusIcon from "../../../assets/icons/house-plus-icon.svg";
import websiteIcon from "../../../assets/icons/website-icon.svg";
import settingVerifyIcon from "../../../assets/icons/setting-verify-icon.svg";
import laptopIcon from "../../../assets/icons/laptop-icon.svg";
import facesIcon from "../../../assets/icons/emojis-icon.svg";
import communicationIcon from "../../../assets/icons/communication-icon.svg";

const data = [
    {
        name: 'Findability',
        value: 90,
        text: 'The Property achieves a 91% success rate in capturing contact information, leaving 9% lost'
    },
    {
        name: 'User Experience',
        value: 50,
        text: 'The Property achieves a 91% success rate in capturing contact information, leaving 9% lost'
    }
];

const observationData1 = [
    {
        icon: resultSearchIcon,
        title: 'Search Results',
        percent: '5.0'
    },
    {
        icon: housePlusIcon,
        title: 'Google My Business',
        percent: '5.0'
    },
    {
        icon: websiteIcon,
        title: 'Website',
        percent: '5.0'
    }
];

const observationData2 = [
    {
        icon: settingVerifyIcon,
        title: 'Website Effectiveness',
        percent: '5.0'
    },
    {
        icon: laptopIcon,
        title: 'Website Operations',
        percent: '5.0'
    },
    {
        icon: facesIcon,
        title: 'Overall User Experience',
        percent: '5.0'
    },
    {
        icon: communicationIcon,
        title: 'Follow-Up',
        percent: '5.0'
    }
];

const styles = {
    barSize: 280,
    height: window.innerWidth < 1280 ? 700 : '100%', // Adjust height on small screen
}

export default function WebProduct() {
    return (
        <div className='grid grid-cols-1 xl:grid-cols-2 gap-10'>
            <div className='overflow-hidden md:overflow-visible h-full'>
                <div
                    className='border border-black/20 px-5 py-6 rounded-2xl h-full overflow-x-scroll md:overflow-visible scrollbar-hide'>
                    <div className='w-[600px] sm:w-[calc(100%-10px)] h-full'>
                        <SimpleLineBarChart data={data} styles={styles}/>
                    </div>
                </div>
            </div>
            <div>
                <OverallObservation title={'Overall Observation'}
                                    data1={observationData1} data2={observationData2}/>
            </div>
        </div>
    )
}
