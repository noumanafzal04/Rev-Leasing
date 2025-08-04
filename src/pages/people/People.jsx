import React, {lazy, Suspense, useEffect, useState} from 'react';
import { IoArrowForward } from "react-icons/io5";

import DashboardLayout from "../../layout/DashboardLayout.jsx";
import PageHeading from "../../ui/PageHeading.jsx";
import GaugeChartCard from "../../ui/GaugeChartCard.jsx";
import MultiDonutChartCard from "../../ui/MultiDonutChartCard.jsx";
import {useLocation} from "react-router-dom";

const FirstImpression = lazy(() => import('./partials/FirstImpression.jsx'));
const Discovery = lazy(() => import('./partials/Discovery.jsx'));
const ProductKnowledge = lazy(() => import('./partials/ProductKnowledge.jsx'));
const OvercomingObjections = lazy(() => import('./partials/OvercomingObjections.jsx'));
const Compliance = lazy(() => import('./partials/Compliance.jsx'));
const Closing = lazy(() => import('./partials/Closing.jsx'));
const CustomerExperience = lazy(() => import('./partials/CustomerExperience.jsx'));
const FollowUp = lazy(() => import('./partials/FollowUp.jsx'));

const GaugeChartCardData = [
    {name: 'Total', value: 100},
    {name: 'Progress', value: 55},
];

const RadialBarChartData = [
    [{
        name: 'Onsite Tour',
        value: 55,
        fill: '#437AAF',
    }],
    [{
        name: 'Enhanced Phone Tour',
        value: 55,
        fill: '#437AAF',
    }]
];

const tabs = [
    { key: 'FirstImpression', label: 'First Impression' },
    { key: 'Discovery', label: 'Discovery' },
    { key: 'ProductKnowledge', label: 'Product Knowledge' },
    { key: 'OvercomingObjections', label: 'Overcoming Objections' },
    { key: 'Compliance', label: 'Compliance' },
    { key: 'Closing', label: 'Closing' },
    { key: 'CustomerExperience', label: 'Customer Experience' },
    { key: 'FollowUp', label: 'Follow-Up' }
];

export default function People() {
    const location = useLocation();
    const [activeTab, setActiveTab] = useState('FirstImpression');

    useEffect(() => {
        const anchor = location.hash?.substring(1);
        if (anchor) {
            const el = document.getElementById(anchor);
            if (el) {
                el.scrollIntoView({ behavior: "smooth" });
            }
        }
    }, [location]);


    return (
        <DashboardLayout>
            <>
                <div className='pb-6'>
                    <PageHeading title={'People Score Of Portfolio'} date={'April 30, 25'}/>
                </div>
                <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
                    <div className="xl:col-span-2 col-span-1">
                        <GaugeChartCard
                            title='People Total Aggregated Score'
                            data={GaugeChartCardData}
                            sign={false}
                            page={'people'}
                            id='people_total_aggregated_score'
                        />
                    </div>
                    <div className="xl:col-span-3 col-span-1">
                        <MultiDonutChartCard
                            title='People Score Breakdown'
                            data={RadialBarChartData}
                            numberOfCharts={2}
                            showIcon={true}
                        />
                    </div>
                </div>
                <div id='component_performance_breakdown'
                    className='px-4 py-3 relative rounded-2xl border border-gainsboro h-full mt-7 xs:px-5 xs:py-4 md:px-6 md:py-5'>
                    <h2 className='text-raisin-black font-medium text-sm mb-4 flex xs:text-base md:text-lg lg:text-base xl:text-xl'>
                        Component Performance & Breakdown
                    </h2>
                    <div>
                        {/* Tabs */}
                        <div
                            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 mb-4 bg-raisin-black/80 p-1 lg:p-0.5 rounded-lg flex-wrap">
                            {tabs.map((tab, index) => (
                                <div key={tab.key} className='flex items-center justify-center '>
                                    <button
                                        className={`cursor-pointer w-full h-full px-4 py-2 rounded-lg font-medium text-sm xl:px-1 lg:text-xs 2xl:text-xs ${
                                            activeTab === tab.key ? 'bg-white text-charcoal-green' : 'bg-transparent text-white'
                                        }`}
                                        onClick={() => setActiveTab(tab.key)}
                                    >
                                        {tab.label}
                                    </button>
                                    {index < tabs.length - 1 && (
                                        <div className='hidden xl:block'>
                                            <IoArrowForward color="#ffffff" size="18px"/>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Tab Content */}
                        <Suspense fallback={<div className='h-[100vh]'>Loading chart...</div>}>
                            {activeTab === 'FirstImpression' && <FirstImpression/>}
                            {activeTab === 'Discovery' && <Discovery/>}
                            {activeTab === 'ProductKnowledge' && <ProductKnowledge/>}
                            {activeTab === 'OvercomingObjections' && <OvercomingObjections/>}
                            {activeTab === 'Compliance' && <Compliance/>}
                            {activeTab === 'Closing' && <Closing/>}
                            {activeTab === 'CustomerExperience' && <CustomerExperience />}
                            {activeTab === 'FollowUp' && <FollowUp />}
                        </Suspense>
                    </div>
                </div>
            </>
        </DashboardLayout>
    )
}
