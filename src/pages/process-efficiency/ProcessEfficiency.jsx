import React, {useEffect} from 'react'
import {useLocation} from "react-router-dom";

import DashboardLayout from "../../layout/DashboardLayout.jsx";
import PageHeading from "../../ui/PageHeading.jsx";
import GaugeChartCard from "../../ui/GaugeChartCard.jsx";
import MultiDonutChartCard from "../../ui/MultiDonutChartCard.jsx";
import LeadOpportunityFunnel from "./partials/LeadOpportunityFunnel.jsx";
import KeyInsights from "./partials/KeyInsights.jsx";

const GaugeChartCardData = [
    {name: 'Total', value: 100},
    {name: 'Progress', value: 75},
];

const RadialBarChartData = [
    [{
        name: 'Capture Efficiency',
        value: 95,
        fill: '#437AAF',
    }],
    [{
        name: 'Conversion Efficiency',
        value: 95,
        fill: '#437AAF',
    }],
    [{
        name: 'Follow Up Efficiency',
        value: 60,
        fill: '#437AAF',
    }]
];

export default function ProcessEfficiency() {
    const location = useLocation();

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
            <div className='pb-6'>
                <PageHeading title={'Process Efficiency'} date={'April 30, 25'}/>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
                <div className="xl:col-span-2 col-span-1">
                    <GaugeChartCard
                        title='Team Conversion Efficiency'
                        data={GaugeChartCardData}
                        page={'process'}
                        id='team_conversion_efficiency'
                    />
                </div>
                <div className="xl:col-span-3 col-span-1">
                    <MultiDonutChartCard
                        title='Product Score Breakdown'
                        data={RadialBarChartData}
                        numberOfCharts={3}
                        showIcon={true}
                        modalData={false}
                    />
                </div>
            </div>

            <div>
                <LeadOpportunityFunnel />
            </div>

            <div>
                <KeyInsights />
            </div>
        </DashboardLayout>
    )
}
