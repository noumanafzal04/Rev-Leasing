import React, {useRef, useState, useEffect} from 'react';
import {PieChart, Pie, Cell, ResponsiveContainer, Legend} from 'recharts';

import hoveredIcon from '../assets/icons/dash-line.svg'

const COLORS = ['#437AAF', '#999999'];

export default function GaugeChartCard({data, title, sign = false, page, id}) {
    const chartRef = useRef(null);
    const [dimensions, setDimensions] = useState({width: 0, height: 0});
    const [hovered, setHovered] = useState(false);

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

    const outerRadius = dimensions.width / 2.2;
    const innerRadius = outerRadius * 0.75;


    const total = data?.[0]?.value || 100;
    const progress = data?.[1]?.value || 0;

    const chartData = [
        { name: 'Progress', value: progress },
        { name: 'Remaining', value: Math.max(total - progress, 0) },
    ];

    return (
        <div id={id}
            className='px-4 py-3 relative rounded-2xl border border-licorice/10 h-full xs:px-5 xs:py-4 md:px-6 md:py-5'>
            <h2 className='text-raisin-black font-medium text-sm mb-8 flex xs:text-base md:text-lg lg:text-base xl:text-lg'>
                {title}
                {sign && <span className='text-xs xs:text-base ps-1 -mt-1'>&#174;</span>}
            </h2>

            <div
                ref={chartRef}
                className='w-full aspect-[2/1] relative'
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                {dimensions.width > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>

                            <Pie
                                data={chartData}
                                cx="50%"
                                cy="100%"
                                startAngle={180}
                                endAngle={0}
                                innerRadius={innerRadius}
                                outerRadius={outerRadius}
                                paddingAngle={2}
                                dataKey="value"
                                cornerRadius={14}
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]}/>
                                ))}
                            </Pie>
                            <Legend
                                layout="vertical"
                                verticalAlign="middle"
                                align="center"
                                content={() => (
                                    <div
                                        className='flex flex-col items-center text-black mt-14 xs:mt-20 md:mt-36 lg:mt-20 xl:mt-28'>
                                        <span
                                            className='font-semibold text-4xl xs:text-5xl md:text-7xl lg:text-5xl 2xl:text-7xl'>
                                            {data[1]?.value ?? ''}
                                            <span className='text-black/40 font-normal text-sm sm:text-xl lg:text-2xl'>
                                                {page === 'people' || page === 'product' || page === 'process' ? ' %' : ''}
                                            </span>
                                        </span>
                                        <span
                                            className='font-light text-xs xs:text-base md:text-lg lg:text-sm xl:text-lg capitalize'>
                                            out of {data[0]?.value ?? ''}
                                        </span>
                                    </div>
                                )}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                )}

                {/* Dashed line and tooltip on hover */}
                {hovered && page === 'home' && (
                    <>
                        <img src={hoveredIcon} alt='hovered'
                             className='absolute top-4 sm:top-6 h-13 sm:h-28 sm:top-5 md:h-20 left-1/2 -translate-x-12  xl:h-14 xl:top-1 2xl:top-3 2xl:h-20'/>
                        <div
                            className="absolute text-eerie-black text-sm text-nowrap font-medium -top-6 sm:top-0 left-0 sm:left-1/2 sm:-translate-x-28 xl:-top-3">
                            National Average: 330
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
