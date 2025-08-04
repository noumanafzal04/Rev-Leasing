import React, {useEffect} from 'react'

import DashboardLayout from "../../layout/DashboardLayout.jsx";
import PageHeading from "../../ui/PageHeading.jsx";
import GaugeChartCard from "../../ui/GaugeChartCard.jsx";
import MultiDonutChartCard from "../../ui/MultiDonutChartCard.jsx";
import PerformanceIndicator from "./partials/PerformanceIndicator.jsx";
import ScoreBreakdown from "./partials/ScoreBreakdown.jsx";
import {usePortfolioToggle} from "../../context/PortfolioContext.jsx";
import PortfolioTable from "./partials/PortfolioTable.jsx";

import attemptsAnswerIcon from '../../assets/icons/attemptAnswer.svg';
import discoveryIcon from '../../assets/icons/discover.svg';
import tourOfferIcon from '../../assets/icons/offerRate.svg';
import showUnitIcon from '../../assets/icons/gift.svg';
import attemptsCloseIcon from '../../assets/icons/attempToClose.svg';
import postInteractionIcon from '../../assets/icons/postInteraction.svg';
import {useLocation} from "react-router-dom";

const GaugeChartCardData = [
    {name: 'Total', value: 700},
    {name: 'Progress', value: 454},
];

const RadialBarChartData = [
    [{
        name: 'people',
        value: 55,
        fill: '#437AAF',
    }],
    [{
        name: 'Process Efficiency',
        value: 55,
        fill: '#437AAF',
    }],
    [{
        name: 'Product',
        value: 55,
        fill: '#437AAF',
    }]
];

const performanceIndicators = [
    {
        icon: attemptsAnswerIcon,
        title: 'No.  Of Attempts Per Answer',
        percent: '1.1'
    },
    {
        icon: discoveryIcon,
        title: 'Discovery Of Needs',
        percent: '3.2'
    },
    {
        icon: tourOfferIcon,
        title: 'Tour Offer Rates',
        percent: '90'
    },
    {
        icon: showUnitIcon,
        title: 'Show Unit Presentability',
        percent: '100'
    },
    {
        icon: attemptsCloseIcon,
        title: 'Attempts To Close',
        percent: '14'
    },
    {
        icon: postInteractionIcon,
        title: 'Post Interaction Follow Up',
        percent: '80'
    },
];

export default function Home() {
    const location = useLocation();
    const { portfolioToggle: toggle, setPortfolioToggle: setToggle } = usePortfolioToggle();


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
        <>
            <DashboardLayout>
                {toggle ? (
                    <>
                        <div className='pb-6'>
                            <PageHeading title={'Sample Luxury Residences'} date={'April 30, 25'}/>
                        </div>
                        <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
                            <div className="xl:col-span-2 col-span-1">
                                <GaugeChartCard
                                    title='Rev Leasing Score'
                                    data={GaugeChartCardData}
                                    sign={true}
                                    page={'home'}
                                    id='#rev_leasing_score'
                                />
                            </div>
                            <div className="xl:col-span-3 col-span-1">
                                <MultiDonutChartCard
                                    title='3P’s Component Scores'
                                    data={RadialBarChartData}
                                    numberOfCharts={3}
                                    showIcon={true}
                                    id='3P_component_scores'
                                />
                            </div>
                        </div>
                        <div className='mt-7'>
                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                                <div>
                                    <PerformanceIndicator title={'Key Performance Indicators'} id='key_performance_indicators'
                                                          data={performanceIndicators}/>
                                </div>
                                <div>
                                    <ScoreBreakdown title={'3P’s Component Scores Breakdown'}/>
                                </div>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className='h-full overflow-hidden'>
                        <PortfolioTable />
                    </div>
                )}
            </DashboardLayout>
        </>
    )
}
