import React, {useEffect, useRef, useState} from 'react'
import {Cell, Legend, PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer} from "recharts";

import infoIcon from '../assets/icons/info.svg';

const COLORS = ['#999999','#437AAF'];

export default function RadialBarChartCard({data, numberOfCharts, showIcon}) {
    const chartRef = useRef(null);
    const [dimensions, setDimensions] = useState({width: 0, height: 0});
    const [hovered, setHovered] = useState(false);

    // Measure chart container dimensions
    useEffect(() => {
        const updateSize = () => {
            if (chartRef.current) {
                const {width, height} = chartRef.current.getBoundingClientRect();
                setDimensions({width, height});
            }
        };
        updateSize();
        window.addEventListener('resize', updateSize);
        return () => window.removeEventListener('resize', updateSize);
    }, []);

    const outerRadius = numberOfCharts === 3 ? dimensions.width / 1.85 : dimensions.width / 2.8;
    const innerRadius = outerRadius * 0.8;

    const progress = data?.[0]?.value || 0;
    const chartData = [
        { name: 'Progress', value: progress, fill: COLORS[0] },
    ];

    return (
        <div ref={chartRef}
             className={`w-full ${numberOfCharts === 3 && 'aspect-[1/1.1]'} ${numberOfCharts === 2 && 'h-[32vh] min-[490px]:h-[40vh] min-[576px]:h-[50vh] min-[700px]:h-[55vh] md:h-75'} relative`}
             onMouseEnter={() => setHovered(true)}
             onMouseLeave={() => setHovered(false)}>
            {dimensions.width > 0 && (
                <ResponsiveContainer width='100%' height='100%'>
                    <RadialBarChart
                        cx="50%"
                        cy="50%"
                        innerRadius={innerRadius}
                        outerRadius={outerRadius}
                        barSize={50}
                        data={chartData}
                        startAngle={90}
                        endAngle={-270}
                    >
                        <PolarAngleAxis type="number" domain={[0, 100]} tick={false}/>
                        <RadialBar
                            dataKey="value"
                            background={{fill: '#999999'}}
                            clockWise
                            cornerRadius={20}
                        >
                            {data.map((entry, idx) => (
                                <Cell key={idx} fill={entry.fill || COLORS[idx % COLORS.length]}/>
                            ))}
                        </RadialBar>
                        <Legend
                            layout="vertical"
                            verticalAlign="middle"
                            align="center"
                            content={() => (
                                <div
                                    className='flex flex-col items-center text-black gap-1'>
                                    <div
                                        className="font-medium text-xs flex gap-1 items-center justify-center xs:text-xl md:text-sm lg:text-[12px] xl:text-[10px] 2xl:text-sm 3xl:text-base capitalize">
                                        {(() => {
                                            const name = data[0]?.name || '';
                                            const splitNames = name.split(' ');

                                            if (
                                                name === 'Enhanced Phone Tour' ||
                                                name === 'Capture Efficiency' ||
                                                name === 'Conversion Efficiency' ||
                                                name === 'Follow Up Efficiency'
                                            ) {
                                                if (name === 'Follow Up Efficiency' && splitNames.length >= 3) {
                                                    return (
                                                        <>
                                                            {splitNames.slice(0, 2).join(' ')}<br/>
                                                            {splitNames[2]}
                                                        </>
                                                    );
                                                }

                                                return (
                                                    <>
                                                        {splitNames[0]}<br/>
                                                        {splitNames.slice(1).join(' ')}
                                                    </>
                                                );
                                            }

                                            return name;
                                        })()}

                                        {showIcon && <img src={infoIcon} alt="information"/>}
                                    </div>

                                    <span
                                        className='font-semibold text-4xl xs:text-6xl md:text-3xl lg:text-3xl xl:text-3xl 2xl:text-4xl'>
                                        {data[0]?.value ?? ''}%
                                    </span>
                                </div>
                            )}
                        />
                    </RadialBarChart>
                </ResponsiveContainer>
            )}
            {/* Dashed line and tooltip on hover */}
            {hovered && (
                <div className='absolute -top-24 2xl:-top-28 left-1/2 -translate-x-1/2 w-56 2xl:w-64'>
                    <div
                        className="flex justify-center items-center flex-col bg-white px-2.5 border-solid border border-black/20 rounded-xl">
                        <div
                            className="flex self-stretch justify-between items-center flex-row gap-2.5 border-b border-b-black/10 py-2 text-black">
                            <span className="text-xs 2xl:text-sm font-normal">
                              Property score
                            </span>
                            <span className="text-xs 2xl:text-sm font-medium">
                              55%
                            </span>
                        </div>

                        <div
                            className="flex self-stretch justify-between items-center flex-row gap-2.5 border-b border-b-black/10 py-2 text-black">
                            <span className="text-xs 2xl:text-sm font-normal">
                              RLS Benchmark
                            </span>
                            <span className="text-xs 2xl:text-sm font-medium">
                              32%
                            </span>
                        </div>

                        <div
                            className="flex self-stretch justify-between items-center flex-row gap-2.5 py-2 text-black">
                            <span className="text-xs 2xl:text-sm font-normal">
                              Highest Achieved To Date
                            </span>
                            <span className="text-xs 2xl:text-sm font-medium">
                              85%
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
