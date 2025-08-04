import React from 'react'
import FunnelBarChart from "../../../ui/FunnelBarChart.jsx";
import FunnelOverallObservation from "../components/FunnelOverallObservation.jsx";

import callCaptureIcon from "../../../assets/icons/call-capture.svg";
import leadIcon from "../../../assets/icons/lead.svg";
import prospectIcon from "../../../assets/icons/prospect-conversion.svg";
import tourIcon from "../../../assets/icons/tour-offer.svg";

const data = [
    {
        value: 100,
        name: "Inbound Traffic",
        fill: "#0C6DC7",
        loss: 0,
        text: "The Property Achieves a 100% Success Rate in Inbound Traffic, leaving No loss in opportunities. this reflects strong initial engagement."
    },
    {
        value: 85,
        name: "Contact Capture",
        fill: "#58A3EA",
        loss: 9,
        text: "The Property Achieves a 91% Success Rate in capturing information, leaving a 9% loss in oppertunities. this reflects strong initial egagment and lead collection."
    },
    {
        value: 72,
        name: "Lead Conversion",
        fill: "#99C8F4",
        loss: 9,
        text: "at 64% prospect conversion, a 36% lost opportunity suggests gap in aligning key needs-such as floorplan type, move in date, and budget-with available offerings. refining discovery and qualification strategies could support stronger conversion."
    },
    {
        value: 57,
        name: "Prospect Conversion",
        fill: "#BBDEFF",
        loss: 64,
        text: "only 57% of prospects are offered tours, resulting in a 43% lost opportunity. increasing tour invitations and stressing their value is essential to convert more interested leads into scheduled visits."
    },
    {
        value: 42,
        name: "Tour Offering",
        fill: "#D3E6F8",
        loss: 43,
        text: "the 43% overall lost opportunity highlights tour engagement as primary area to improve. better tour execution and confirmation practices will be critical for driving leases outcomes."
    }
]

const observationData = [
    {
        icon: callCaptureIcon,
        title: 'Contact Capture',
        percent: '91'
    },
    {
        icon: leadIcon,
        title: 'Lead Conversion',
        percent: '91'
    },
    {
        icon: prospectIcon,
        title: 'Prospect Conversion',
        percent: '64'
    },
    {
        icon: tourIcon,
        title: 'Tour Offering',
        percent: '57'
    }
];

export default function LeadOpportunityFunnel() {
    return (
        <>
            <div id='lead_opportunity_funnel'
                className='flex flex-col mt-7 sm:items-center sm:justify-between gap-5 px-4 py-3 rounded-t-2xl border border-dark-silver bg-dark-silver sm:flex-row'>
                <h2 className='text-white font-medium text-sm flex xs:text-base md:text-lg lg:text-base'>
                    Lead Opportunity Funnel
                </h2>
            </div>
            <div
                className='px-4 py-3 border border-black/20 rounded-b-2xl xs:px-5 xs:py-4 md:px-6 md:py-5'>
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                    <div className="col-span-12 xl:col-span-8">
                        <div className='overflow-hidden'>
                            <div
                                className='overflow-x-scroll scrollbar-hide h-[70vh] sm:h-[65vh] lg:h-[70vh]'>
                                <div className='w-[800px] sm:w-[1000px] md:w-[calc(100%-10px)]'>
                                    <FunnelBarChart data={data}/>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-span-12 xl:col-span-4">
                        <FunnelOverallObservation title={'Overall Observation'}
                                                  data1={observationData}/>
                    </div>
                </div>
            </div>
        </>
    )
}
