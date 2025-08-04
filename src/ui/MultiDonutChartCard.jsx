import React from 'react';
import { RxCross2 } from "react-icons/rx";
import {Button, Typography} from "@mui/material";

import {useModal} from "../context/ModalContext.jsx";
import RadialBarChartCard from "./RadialBarChartCard.jsx";

export default function MultiDonutChartCard({title, data, numberOfCharts, showIcon = false, modalData, id}) {
    const { showModal, hideModal } = useModal();

    const handleOpen = () => {
        showModal(
            <>
                <div className='relative'>
                    <h5
                        className="text-raisin-black text-2xl font-medium text-lg md:text-2xl pe-8">
                      Response Rating Breakdown Details
                    </h5>
                    <div className='absolute -top-3 -right-3 p-2 cursor-pointer'>
                        <RxCross2 size={'28px'} onClick={hideModal} />
                    </div>

                    <p
                        className="text-eerie-black text-xs sm:text-sm font-medium mt-4 leading-6">
                        The property performs exceptionally well in the 24-month period, with a
                        99% response rate and a strong base of 5-star reviews, supported by
                        minimal lower-rated feedback, reflecting high engagement and
                        satisfaction. In the 12-month period, performance improves to a perfect
                        100% response rate, and the lack of negative reviews reinforces a
                        consistent and positive resident experience. The 6-month period
                        continues this momentum with another 100% response rate and exclusively
                        4- and 5-star reviews, demonstrating strong service quality and
                        effective, ongoing engagement.
                    </p>
                </div>
            </>
        );
    };

    return (
        <>
            <div id={id}
                className='flex flex-col sm:items-center sm:justify-between gap-5 px-4 py-3 rounded-t-2xl border border-dark-silver bg-dark-silver sm:flex-row'>
                <h2 className='text-white font-medium text-sm flex xs:text-base md:text-lg lg:text-base'>
                    {title}
                </h2>
                {modalData && (
                    <>
                        <button onClick={handleOpen}
                                className="py-2 px-3 bg-white/10 border border-white/20 border rounded-lg cursor-pointer">
                            <span className="text-white text-xs sm:text-sm font-normal">
                                View Details
                            </span>
                        </button>
                    </>
                )}
            </div>
            <div
                className='px-4 py-3 border border-black/20 rounded-b-2xl flex items-center justify-between gap-3 flex-col xs:px-5 xs:py-4 md:px-6 md:py-5 md:flex-row'>
                {
                    data.map((item, index) => (
                        <RadialBarChartCard
                            key={index}
                            data={item}
                            numberOfCharts={numberOfCharts}
                            showIcon={showIcon}
                        />
                    ))
                }
            </div>
        </>
    )
}
