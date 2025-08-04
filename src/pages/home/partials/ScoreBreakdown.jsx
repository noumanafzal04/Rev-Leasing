import React, {lazy, Suspense, useState} from 'react'

const PeopleChart = lazy(() => import('../components/PeopleChart.jsx'));
const ProcessEfficiencyChart = lazy(() => import('../components/ProcessEfficiencyChart.jsx'));
const ProductChart = lazy(() => import('../components/ProductChart.jsx'));

export default function ScoreBreakdown({title}) {
    const [activeTab, setActiveTab] = useState('People');

    return (
        <div
            className='px-4 py-3 overflow-hidden relative rounded-2xl border border-licorice/10 h-full xs:px-5 xs:py-4 md:px-6 md:py-5 xl:px-4'>
            <h2 className='text-raisin-black font-medium text-sm mb-4 flex xs:text-base md:text-lg lg:text-base xl:text-lg'>
                {title}
            </h2>

            <div>
                {/* Tabs */}
                <div className="flex flex-col sm:flex-row items-center justify-between mb-4 bg-raisin-black/80 p-0.5 rounded-md">
                    <button
                        className={`cursor-pointer w-full sm:flex-1/3 px-4 py-2 rounded-md min-h-full font-medium text-sm lg:text-xs 2xl:text-base ${
                            activeTab === 'People' ? 'bg-white text-charcoal-green' : 'bg-transparent text-white'
                        }`}
                        onClick={() => setActiveTab('People')}
                    >
                        People
                    </button>
                    <button
                        className={`cursor-pointer w-full sm:flex-1/3 px-4 py-2 rounded-md min-h-full font-medium text-sm lg:text-xs 2xl:text-base ${
                            activeTab === 'Process' ? 'bg-white text-charcoal-green' : 'bg-transparent text-white'
                        }`}
                        onClick={() => setActiveTab('Process')}
                    >
                        Process Efficiency
                    </button>
                    <button
                        className={`cursor-pointer w-full sm:flex-1/3 px-4 py-2 rounded-md min-h-full font-medium text-sm lg:text-xs 2xl:text-base ${
                            activeTab === 'Product' ? 'bg-white text-charcoal-green' : 'bg-transparent text-white'
                        }`}
                        onClick={() => setActiveTab('Product')}
                    >
                        Product
                    </button>
                </div>
                {/* Tab Content */}
                <Suspense fallback={<div>Loading chart...</div>}>
                    {activeTab === 'People' && <PeopleChart />}
                    {activeTab === 'Process' && <ProcessEfficiencyChart />}
                    {activeTab === 'Product' && <ProductChart />}
                </Suspense>
            </div>
        </div>
    )
}
