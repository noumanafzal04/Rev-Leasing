import React from 'react'
import SubComponentTopRow from "../components/SubComponentTopRow.jsx";
import VerticalLinBarChart from "../../../ui/VerticalLinBarChart.jsx";
import KeyTrendCard from "../components/KeyTrendCard.jsx";

import puzzelIcon from "../../../assets/icons/puzzel-icon.svg";
import percentDollarIcon from "../../../assets/icons/percentage-dollar.svg";
import brainIdeaIcon from "../../../assets/icons/innovation-idea.svg";
import profitIcon from "../../../assets/icons/profit-icon.svg";
import SliderBar from "../../../ui/SliderBar.jsx";

const data = [
    {
        name: 'Enhanced Phone Tour',
        value: 78,
        text: 'Surpasses benchmark, showing strong rapport and prospect engagement.'
    },
    {
        name: 'Onsite Tour',
        value: 82,
        text: 'Surpasses benchmark, showing strong rapport and prospect engagement.'
    },
];

const keyTrendsData = [
    {
        icon: puzzelIcon,
        title: 'Addressed product/service-related objection(s)',
        value: '4',
        total: '4'
    },
    {
        icon: percentDollarIcon,
        title: 'Addressed closing-related objection(s)',
        value: '3',
        total: '3'
    },
    {
        icon: brainIdeaIcon,
        title: 'Explored objection(s) reasons',
        value: '3',
        total: '4'
    },
    {
        icon: profitIcon,
        title: 'Reinforced value proposition',
        value: '1',
        total: '1'
    }
];

const styles = {
    barSize: 170,
    height: 400,
}

export default function FollowUp() {
    return (
        <>
            <SubComponentTopRow title={'Follow Up'}/>
            <div className='mb-7'>
                <SliderBar value={80} directCompetitors={40} benchmarkAverage={45}/>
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
