import React from 'react'

import SubComponentTopRow from "../components/SubComponentTopRow.jsx";
import VerticalLinBarChart from "../../../ui/VerticalLinBarChart.jsx";
import KeyTrendCard from "../components/KeyTrendCard.jsx";

import certificationIcon from "../../../assets/icons/certification-icon.svg";
import doubleGearIcon from "../../../assets/icons/double-gear-icon.svg";
import bookIcon from "../../../assets/icons/black-book-icon.svg";
import questionIcon from "../../../assets/icons/outline-question-icon.svg";
import defendIcon from "../../../assets/icons/defened-icon.svg";
import badgeUserIcon from "../../../assets/icons/badge-user-icon.svg";
import SliderBar from "../../../ui/SliderBar.jsx";

const data = [
    {
        name: 'Enhanced Phone Tour',
        value: 43,
        text: 'Surpasses benchmark, showing strong rapport and prospect engagement.'
    },
    {
        name: 'Onsite Tour',
        value: 38,
        text: 'Surpasses benchmark, showing strong rapport and prospect engagement.'
    },
];

const keyTrendsData = [
    {
        icon: certificationIcon,
        title: 'Explained qualification criteria',
        value: '4',
        total: '4'
    },
    {
        icon: doubleGearIcon,
        title: 'Outlined application process',
        value: '4',
        total: '4'
    },
    {
        icon: bookIcon,
        title: 'Demonstrated Fair Housing Knowledge',
        value: '3',
        total: '3'
    },
    {
        icon: questionIcon,
        title: 'Handled Fair Housing Question(s)',
        value: '1',
        total: '1'
    },
    {
        icon: defendIcon,
        title: 'Addressed safety/crime scenario',
        value: '1',
        total: '1'
    },
    {
        icon: badgeUserIcon,
        title: 'Maintained ethical/professionalism',
        value: '3',
        total: '4'
    },
];

const styles = {
    barSize: 170,
    height: 400,
}

export default function Compliance() {
    return (
        <>
            <SubComponentTopRow title={'Compliance'}/>
            <div className='mb-7'>
                <SliderBar value={39} directCompetitors={36} benchmarkAverage={10}/>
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
