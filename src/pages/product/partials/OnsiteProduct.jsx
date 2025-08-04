import React from 'react'

import SimpleLineBarChart from "../../../ui/SimpleLineBarChart.jsx";
import OverallObservation from "../components/OverallObservation.jsx";

import eyeIcon from "../../../assets/icons/eye-icon.svg";
import communityIcon from "../../../assets/icons/community-icon.svg";
import homeIcon from "../../../assets/icons/home-icon.svg";
import searchPieceIcon from "../../../assets/icons/picec-search-icon.svg";

const data = [
    {
        name: 'First Impression',
        value: 90,
        text: 'The Property achieves a 91% success rate in capturing contact information, leaving 9% lost'
    },
    {
        name: 'Community Presentation',
        value: 65,
        text: 'The Property achieves a 91% success rate in capturing contact information, leaving 9% lost'
    },
    {
        name: 'Apartment Presentation',
        value: 50,
        text: 'The Property achieves a 91% success rate in capturing contact information, leaving 9% lost'
    }
];

const observationData = [
    {
        icon: eyeIcon,
        title: 'First Impression',
        percent: '5.0'
    },
    {
        icon: communityIcon,
        title: 'Community Presentation',
        percent: '5.0'
    },
    {
        icon: homeIcon,
        title: 'Apartment Homes',
        percent: '5.0'
    },
    {
        icon: searchPieceIcon,
        title: 'Overall Impression',
        percent: '5.0'
    }
];

const styles = {
    barSize: 180,
    height: window.innerWidth < 1280 ? 700 : '100%', // Adjust height on small screen
}


export default function OnsiteProduct() {
    return (
        <div className='grid grid-cols-1 xl:grid-cols-2 gap-10'>
            <div className='overflow-hidden md:overflow-visible h-full'>
                <div
                    className='border border-black/20 px-5 py-6 rounded-2xl h-full overflow-x-scroll md:overflow-x-visible scrollbar-hide'>
                    <div className='w-[600px] sm:w-[calc(100%-10px)] h-full'>
                        <SimpleLineBarChart data={data} styles={styles}/>
                    </div>
                </div>
            </div>
            <div>
                <OverallObservation title={'Overall Observation'}
                                    data1={observationData}/>
            </div>
        </div>
    )
}
