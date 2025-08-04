import React from 'react'
import VerticalLinBarChart from "../../../ui/VerticalLinBarChart.jsx";
import KeyTrendCard from "../components/KeyTrendCard.jsx";
import SubComponentTopRow from "../components/SubComponentTopRow.jsx";

import smileIcon from "../../../assets/icons/smile.svg";
import calendarIcon from "../../../assets/icons/calandar.svg";
import introIcon from "../../../assets/icons/intro.svg";
import offerSettingIcon from "../../../assets/icons/offer-setting.svg";
import hugeIcon from "../../../assets/icons/huge.svg";
import virusIcon from "../../../assets/icons/virus.svg";
import SliderBar from "../../../ui/SliderBar.jsx";

const data = [
    {
        name: 'Enhanced Phone Tour',
        value: 55,
        text: 'Surpasses benchmark, showing strong rapport and prospect engagement.'
    },
    {
        name: 'Onsite Tour',
        value: 75,
        text: 'Surpasses benchmark, showing strong rapport and prospect engagement.'
    },
];

const keyTrendsData = [
    {
        icon: smileIcon,
        title: 'Stood and greeted with a smile',
        value: '4',
        total: '4'
    },
    {
        icon: calendarIcon,
        title: 'Acknowledged scheduled appointment',
        value: '3',
        total: '3'
    },
    {
        icon: introIcon,
        title: 'Introduced by name',
        value: '0',
        total: '4'
    },
    {
        icon: offerSettingIcon,
        title: 'Offered assistance',
        value: '1',
        total: '1'
    },
    {
        icon: hugeIcon,
        title: 'Provided warm welcome',
        value: '1',
        total: '1'
    },
    {
        icon: virusIcon,
        title: 'Built initial rapport',
        value: '3',
        total: '4'
    },
];

const styles = {
    barSize: 170,
    height: 400,
}

export default function FirstImpression() {
    return (
        <>
            <SubComponentTopRow title={'First Impression'}/>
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
