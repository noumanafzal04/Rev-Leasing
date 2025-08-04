import React, {lazy, Suspense, useEffect, useState} from 'react'
import {useLocation} from "react-router-dom";
import {RxCross2} from "react-icons/rx";

import {useModal} from "../../context/ModalContext.jsx";
import DashboardLayout from "../../layout/DashboardLayout.jsx";
import PageHeading from "../../ui/PageHeading.jsx";
import GaugeChartCard from "../../ui/GaugeChartCard.jsx";
import MultiDonutChartCard from "../../ui/MultiDonutChartCard.jsx";

import googleIcon from '../../assets/icons/google-Icon.svg';

const OnsiteProduct = lazy(() => import('./partials/OnsiteProduct.jsx'));
const WebProduct = lazy(() => import('./partials/WebProduct.jsx'));
const OnlineReputation = lazy(() => import('./partials/OnlineReputation.jsx'));

const GaugeChartCardData = [
    {name: 'Total', value: 100},
    {name: 'Progress', value: 84},
];

const RadialBarChartData = [
    [{
        name: 'Onsite Product',
        value: 77,
        fill: '#437AAF',
    }],
    [{
        name: 'Web Product',
        value: 84,
        fill: '#437AAF',
    }],
    [{
        name: 'Online Reputation',
        value: 95,
        fill: '#437AAF',
    }]
];

export default function Product() {
    const {showModal, hideModal} = useModal();
    const [activeTab, setActiveTab] = useState('onsiteProduct');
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

    const handleOpen = () => {
        showModal(
            <>
                <div className='relative'>
                    <h5
                        className="text-raisin-black text-2xl font-medium text-lg md:text-2xl pe-8">
                        Qualitative Observations
                    </h5>
                    <div className='absolute -top-3 -right-3 p-2 cursor-pointer'>
                        <RxCross2 size={'28px'} onClick={hideModal}/>
                    </div>

                    <div className="flex justify-start items-start flex-col gap-2 mt-5">
                        <div className="flex  justify-start items-start flex-col gap-2">
                            <span
                                className="text-raisin-black font-semibold text-base">
                              Tone Consistency
                            </span>
                            <p
                                className=" text-eerie-black text-sm font-medium">
                                The responses maintain a consistently professional and polite tone,
                                which is essential for maintaining credibility. However, they often
                                feel overly standardized, lacking variation that would make them feel
                                more genuine. Responses to positive reviews could be more
                                enthusiastic, while negative reviews could incorporate a more
                                empathetic tone.
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-start items-start flex-col gap-2 mt-5">
                        <div className="flex  justify-start items-start flex-col gap-2">
                            <span
                                className="text-raisin-black font-semibold text-base">
                              Personalization
                            </span>
                            <p
                                className=" text-eerie-black text-sm font-medium">
                                Most responses include the reviewer’s name, which adds a basic level of personalization,
                                but they rarely go beyond that. Many responses do not reference the specific details or
                                concerns mentioned in the review, making them feel templated rather than uniquely
                                crafted for each reviewer.
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-start items-start flex-col gap-2 mt-5">
                        <div className="flex  justify-start items-start flex-col gap-2">
                            <span
                                className="text-raisin-black font-semibold text-base">
                              Engagement
                            </span>
                            <p
                                className=" text-eerie-black text-sm font-medium">
                                Responses acknowledge feedback but do not create meaningful opportunities for further
                                interaction. Positive reviews could be leveraged to build community engagement by
                                encouraging reviewers to share more or participate in property activities. Negative
                                reviews would benefit from more proactive responses, such as offering clear next steps
                                for resolution rather than just acknowledging the concern.
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-start items-start flex-col gap-2 mt-5">
                        <div className="flex  justify-start items-start flex-col gap-2">
                            <span
                                className="text-raisin-black font-semibold text-base">
                              Room For Improvement
                            </span>
                            <p
                                className=" text-eerie-black text-sm font-medium">
                                The responses could be significantly improved by incorporating more detailed, specific
                                references to each review, making them feel more authentic. Negative feedback should be
                                met with empathetic, action-oriented responses that reassure the reviewer of
                                improvements. Positive reviews should receive more thoughtful acknowledgments that
                                highlight what the reviewer appreciated, fostering stronger relationships with current
                                and prospective residents. A more engaging and personalized approach would make
                                responses feel less transactional and more relationship-driven.
                            </p>
                        </div>
                    </div>
                </div>
            </>
        );
    };

    return (
        <DashboardLayout>
            <div className='pb-6'>
                <PageHeading title={'Overview Of Product'} date={'April 30, 25'}/>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
                <div className="xl:col-span-2 col-span-1">
                    <GaugeChartCard
                        title='Product Scores'
                        data={GaugeChartCardData}
                        page={'product'}
                        id='product_scores'
                    />
                </div>
                <div className="xl:col-span-3 col-span-1">
                    <MultiDonutChartCard
                        title='Product Score Breakdown'
                        data={RadialBarChartData}
                        numberOfCharts={3}
                        showIcon={false}
                        modalData={true}
                    />
                </div>
            </div>

            <div id='product_performance_breakdown'
                className='px-4 py-3 relative rounded-2xl border border-gainsboro h-full mt-7 xs:px-5 xs:py-4 md:px-4 md:py-3'>
                <div
                    className='flex flex-col items-start justify-center sm:flex-row sm:items-center sm:justify-between gap-3 mb-4'>
                    <h2 className='text-raisin-black font-medium text-sm flex xs:text-base md:text-lg lg:text-base xl:text-xl'>
                        Product Performance & Breakdown
                    </h2>
                    <button onClick={handleOpen}
                            className="w-full py-2 px-3 bg-[rgba(30,30,30,0.05)] border-solid border-[rgba(0,0,0,0.2)] border rounded-lg cursor-pointer sm:w-auto">
                      <span className="text-eerie-black text-xs sm:text-sm font-normal">
                        View Details
                      </span>
                    </button>
                </div>

                <div>
                    {/* Tabs */}
                    <div
                        className="flex flex-col sm:flex-row items-center justify-between mb-7 bg-raisin-black/80 p-0.5 rounded-md">
                        <button
                            className={`cursor-pointer w-full sm:flex-1/3 px-4 py-2 rounded-md min-h-full font-medium text-sm lg:text-xs 2xl:text-base ${
                                activeTab === 'onsiteProduct' ? 'bg-white text-charcoal-green' : 'bg-transparent text-white'
                            }`}
                            onClick={() => setActiveTab('onsiteProduct')}
                        >
                            Onsite Product
                        </button>
                        <button
                            className={`cursor-pointer w-full sm:flex-1/3 px-4 py-2 rounded-md min-h-full font-medium text-sm lg:text-xs 2xl:text-base ${
                                activeTab === 'webProduct' ? 'bg-white text-charcoal-green' : 'bg-transparent text-white'
                            }`}
                            onClick={() => setActiveTab('webProduct')}
                        >
                            Web Product
                        </button>
                        <button
                            className={`cursor-pointer w-full sm:flex-1/3 px-4 py-2 rounded-md min-h-full font-medium text-sm lg:text-xs 2xl:text-base ${
                                activeTab === 'onlineReputation' ? 'bg-white text-charcoal-green' : 'bg-transparent text-white'
                            }`}
                            onClick={() => setActiveTab('onlineReputation')}
                        >
                            Online Reputation
                        </button>
                    </div>
                    <Suspense fallback={<div className='h-[80vh]'>Loading chart...</div>}>
                        {activeTab === 'onsiteProduct' && <OnsiteProduct/>}
                        {activeTab === 'webProduct' && <WebProduct/>}
                        {activeTab === 'onlineReputation' && <OnlineReputation/>}
                    </Suspense>
                </div>

                <div className='flex flex-col gap-3 mt-5'>
                    <h6 className='text-eerie-black font-medium text-sm'>Data Sources</h6>
                    <div className='flex gap-4 items-start sm:items-center flex-row flex-wrap'>
                        {[1, 2, 3, 4, 5, 6].map((item, index) => (
                            <div key={index}
                                 className="flex justify-start items-center flex-row gap-1 py-1 px-1 bg-[#00000005] border border-black/20 rounded-2xl">
                                <div>
                                    <img src={googleIcon} alt={'google icon'}/>
                                </div>
                                <span
                                    className="text-eerie-black text-xs text-center">
                                google.com
                            </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}
