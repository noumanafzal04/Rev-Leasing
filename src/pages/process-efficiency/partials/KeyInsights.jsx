import React from 'react'
import SimpleLineBarChart from "../../../ui/SimpleLineBarChart.jsx";

const data = [
    {
        name: 'Call Answer Rate',
        value: 90,
        text: 'The Property achieves a 91% success rate in capturing contact information, leaving 9% lost'
    },
    {
        name: 'Call Connects On 1st Attempt',
        value: 65,
        text: 'The Property achieves a 91% success rate in capturing contact information, leaving 9% lost'
    },
    {
        name: 'Lead Conversion Rate',
        value: 50,
        text: 'The Property achieves a 91% success rate in capturing contact information, leaving 9% lost'
    },
    {
        name: 'Prospect Conversion Rate',
        value: 65,
        text: 'The Property achieves a 91% success rate in capturing contact information, leaving 9% lost'
    },
    {
        name: 'Prospect Engagement Rate',
        value: 96,
        text: 'The Property achieves a 91% success rate in capturing contact information, leaving 9% lost'
    },
    {
        name: 'Tour Confirmation Rate',
        value: 75,
        text: 'The Property achieves a 91% success rate in capturing contact information, leaving 9% lost'
    },
    {
        name: 'Follow Up',
        value: 100,
        text: 'The Property achieves a 91% success rate in capturing contact information, leaving 9% lost'
    },
];

const styles = {
    barSize: 180,
    height: 600
}

export default function KeyInsights() {

    return (
        <>
            <div id='key_insights'
                className='px-4 py-3 overflow-hidden relative rounded-2xl border border-gainsboro h-full mt-7 xs:px-5 xs:py-4 md:px-4 md:py-3'>
                <h2 className='text-raisin-black font-medium text-sm flex xs:text-base md:text-lg lg:text-base xl:text-xl'>
                    Key Insights
                </h2>
                <div className='mt-4 overflow-hidden'>
                    <div
                        className='py-6 w-[88vw] sm:w-[90vw] lg:w-[68vw] xl:w-[74vw] 2xl:w-[100%] h-full overflow-x-scroll scrollbar-hide'>
                        <div className='w-[1050px] xl:w-[calc(100%-10px)]'>
                            <SimpleLineBarChart data={data} styles={styles} hoverCenter={true} keyInsights={true}/>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
