import React from 'react'

import SubComponentTopRow from "../components/SubComponentTopRow.jsx";
import VerticalLinBarChart from "../../../ui/VerticalLinBarChart.jsx";
import KeyTrendCard from "../components/KeyTrendCard.jsx";

import benefitIcon from "../../../assets/icons/selling-benefit-icon.svg";
import puzzelIcon from "../../../assets/icons/puzzel-icon.svg";
import communityIcon from "../../../assets/icons/community-icon.svg";
import ideaStarIcon from "../../../assets/icons/idea-star-icon.svg";
import percentageIcon from "../../../assets/icons/percentage-icon.svg";
import userMessageIcon from "../../../assets/icons/user-message-icon.svg";
import SliderBar from "../../../ui/SliderBar.jsx";


const data = [
    {
        name: 'Enhanced Phone Tour',
        value: 55,
        text: 'Surpasses benchmark, showing strong rapport and prospect engagement.'
    },
    {
        name: 'Onsite Tour',
        value: 79,
        text: 'Surpasses benchmark, showing strong rapport and prospect engagement.'
    },
];

const keyTrendsData = [
    {
        icon: benefitIcon,
        title: 'Used benefit selling',
        value: '1',
        total: '1'
    },
    {
        icon: puzzelIcon,
        title: 'Tailored presentation to needs',
        value: '1',
        total: '1'
    },
    {
        icon: communityIcon,
        title: 'Highlighted community differentiators',
        value: '3',
        total: '4'
    },
    {
        icon: ideaStarIcon,
        title: 'Demonstrated market knowledge',
        value: '1',
        total: '1'
    },
    {
        icon: percentageIcon,
        title: 'Demonstrated upselling technique',
        value: '1',
        total: '1'
    },
    {
        icon: userMessageIcon,
        title: 'Discussed pricing post essential needs discovery',
        value: '3',
        total: '4'
    },
];

const styles = {
    barSize: 170,
    height: 400,
}

export default function ProductKnowledge() {
    return (
        <>
            <SubComponentTopRow title={'Product Knowledge'}/>
            <div className='mb-7'>
                <SliderBar value={68} directCompetitors={62} benchmarkAverage={52}/>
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
