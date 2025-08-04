import React from 'react'

import SubComponentTopRow from "../components/SubComponentTopRow.jsx";
import VerticalLinBarChart from "../../../ui/VerticalLinBarChart.jsx";
import KeyTrendCard from "../components/KeyTrendCard.jsx";

import shareIcon from "../../../assets/icons/share-icon.svg";
import handshakeIcon from "../../../assets/icons/handShake-icon.svg";
import alertIcon from "../../../assets/icons/alert-icon.svg";
import timeAlertIcon from "../../../assets/icons/time-alert-icon.svg";
import lockUser from "../../../assets/icons/lock-user-icon.svg";
import speckIcon from "../../../assets/icons/speak-user-icon.svg";
import SliderBar from "../../../ui/SliderBar.jsx";

const data = [
    {
        name: 'Enhanced Phone Tour',
        value: 100,
        text: 'Surpasses benchmark, showing strong rapport and prospect engagement.'
    },
    {
        name: 'Onsite Tour',
        value: 100,
        text: 'Surpasses benchmark, showing strong rapport and prospect engagement.'
    },
];

const keyTrendsData = [
    {
        icon: shareIcon,
        title: 'Attempted tour scheduling',
        value: '4',
        total: '4'
    },
    {
        icon: handshakeIcon,
        title: 'Used assumptive closing',
        value: '3',
        total: '3'
    },
    {
        icon: alertIcon,
        title: 'Created leasing urgency',
        value: '1',
        total: '1'
    },
    {
        icon: timeAlertIcon,
        title: 'Created urgency to lease today',
        value: '4',
        total: '4'
    },
    {
        icon: lockUser,
        title: 'Provided application access',
        value: '3',
        total: '3'
    },
    {
        icon: speckIcon,
        title: 'Encouraged completing application at leasing office.',
        value: '1',
        total: '1'
    },
];

const styles = {
    barSize: 170,
    height: 400,
}

export default function Closing() {
    return (
        <>
            <SubComponentTopRow title={'Closing'}/>
            <div className='mb-7'>
                <SliderBar value={100} directCompetitors={90} benchmarkAverage={80}/>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                <div className="xl:col-span-6 col-span-1">
                    <div className='overflow-hidden'>
                        <div
                            className='border border-black/20 px-5 py-6 rounded-2xl h-full overflow-x-scroll scrollbar-hide'>
                            <div className='w-[600px] sm:w-[calc(100%-10px)]'>
                                <VerticalLinBarChart data={data} styles={styles} subComponent={true}/>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="xl:col-span-6 col-span-1">
                    <div>
                        <KeyTrendCard title={'Key Trends'}
                                      data1={keyTrendsData}/>
                    </div>
                </div>
            </div>
        </>
    )
}
