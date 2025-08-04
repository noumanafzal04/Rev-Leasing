import React from 'react'

import KeyTrendCard from "../components/KeyTrendCard.jsx";
import SubComponentTopRow from "../components/SubComponentTopRow.jsx";
import VerticalLinBarChart from "../../../ui/VerticalLinBarChart.jsx";

import dbIcon from "../../../assets/icons/db-icon.svg";
import verifyIcon from "../../../assets/icons/verify-icon.svg";
import connectionIcon from "../../../assets/icons/connection.svg";
import floorPlanIcon from "../../../assets/icons/floorPlan.svg";
import findDollorIcon from "../../../assets/icons/undefinedDollor.svg";
import timeFrameIcon from "../../../assets/icons/timeFrame.svg";
import decisionMarker from "../../../assets/icons/decisionMarker.svg";
import saveBuildingIcon from "../../../assets/icons/save-building.svg";
import movePersonIcon from "../../../assets/icons/moving-reason.svg";
import petIcon from "../../../assets/icons/pet-group-icon.svg";
import SliderBar from "../../../ui/SliderBar.jsx";

const data = [
    {
        name: 'Enhanced Phone Tour',
        value: 32,
        text: 'Surpasses benchmark, showing strong rapport and prospect engagement.'
    },
    {
        name: 'Onsite Tour',
        value: 32,
        text: 'Surpasses benchmark, showing strong rapport and prospect engagement.'
    },
];

const keyTrendsData1 = [
    {
        icon: dbIcon,
        title: 'Identified traffic source',
        value: '4',
        total: '4'
    },
    {
        icon: verifyIcon,
        title: 'Verified contact info (phone, email)',
        value: '3',
        total: '3'
    },
    {
        icon: connectionIcon,
        title: 'Determined preferred contact method',
        value: '0',
        total: '4'
    },
    {
        icon: floorPlanIcon,
        title: 'Identified floorplan preferences',
        value: '1',
        total: '1'
    },
    {
        icon: findDollorIcon,
        title: 'Identified budget range',
        value: '1',
        total: '1'
    },
    {
        icon: timeFrameIcon,
        title: 'Identified move-in timeframe',
        value: '3',
        total: '4'
    }
];

const keyTrendsData2= [
    {
        icon: decisionMarker,
        title: 'Identified decision makers',
        value: '1',
        total: '1'
    },
    {
        icon: saveBuildingIcon,
        title: 'Determined apartment needs',
        value: '3',
        total: '4'
    },
    {
        icon: movePersonIcon,
        title: 'Explored moving reason',
        value: '3',
        total: '4'
    },
    {
        icon: petIcon,
        title: 'Discussed pet information',
        value: '3',
        total: '4'
    }
];

const styles = {
    barSize: 310,
    height: window.innerWidth < 1280 ? 400 : '100%', // Adjust height on small screen
}

export default function Discovery() {
    return (
        <>
            <SubComponentTopRow title={'Discovery'}/>
            <div className='mb-7'>
                <SliderBar value={32} directCompetitors={18} benchmarkAverage={12}/>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                <div className="xl:col-span-6 col-span-1">
                    <div className='overflow-hidden h-full'>
                        <div
                            className='border border-black/20 px-5 py-6 rounded-2xl h-full overflow-x-scroll scrollbar-hide'>
                            <div className='w-[600px] sm:w-[calc(100%-10px)] h-full'>
                                <VerticalLinBarChart data={data} styles={styles} subComponent={true}/>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="xl:col-span-6 col-span-1">
                    <div>
                        <KeyTrendCard title={'Key Trends'}
                                      data1={keyTrendsData1} data2={keyTrendsData2}/>
                    </div>
                </div>
            </div>
        </>
    )
}
