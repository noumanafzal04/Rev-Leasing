import React, {useEffect, useState} from 'react';
import {motion, AnimatePresence} from 'framer-motion';
import {
    Funnel,
    FunnelChart,
    LabelList,
    ResponsiveContainer
} from 'recharts';

import dotLine from "../assets/images/line-dot.svg";

export default function FunnelBarChart({data}) {
    const [selectedIndex, setSelectedIndex] = useState(null);

    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') setSelectedIndex(null);
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, []);

    const handleSegmentClick = (index) => {
        // Toggle off if same, otherwise switch to new one
        if (selectedIndex === index) {
            setSelectedIndex(null);
        } else {
            setSelectedIndex(index);
        }
    };

    const CustomTooltipBox = ({x, y, width, height, index}) => {
        if (selectedIndex !== null && selectedIndex !== index) return null;
        const isLast = index === data.length - 1;

        const item = data[index];
        const isSelected = selectedIndex === index;

        const containerHeight = 300; // expanded tooltip height
        const normalHeight = 100;

        const lastIndex = data.length - 1;

        // Consider last two segments as bottom-edge
        const isBottomEdge = index === lastIndex || index === lastIndex - 1;
        // Optional: consider first two as top-edge if needed
        const isTopEdge = index === 0 || index === 1;

        let boxX = x + width + (window.innerWidth < 1510 ? 10 : 30);
        let boxY = y + 0;
        let boxHeight = isSelected ? containerHeight : normalHeight;

        if (isSelected && isBottomEdge) {
            // Expand upward for bottom edge segments
            boxY = y + height - containerHeight + 60;
        }
        // Optional: if you want to expand downward for top edges but shifted a bit:
        else if (isSelected && isTopEdge) {
            boxY = y + 10;
        }

        return (
            <g>
                <image
                    xlinkHref={dotLine}
                    x={x + width - (isLast ? 3 : window.innerWidth > 767 ? 20 : 14)}
                    y={y + height / 2 - 8}
                    width="100"
                    height="16"
                    preserveAspectRatio="xMinYMid"
                />

                <foreignObject x={boxX} y={boxY}
                               width={isSelected ? (window.innerWidth >= 1280 && window.innerWidth <= 1420 ? 240 : 280) : 180}
                               height={boxHeight + 20}>
                    <div xmlns="http://www.w3.org/1999/xhtml"
                         className="bg-white border border-black/20 rounded-lg text-sm relative">

                        <div className="flex items-center gap-2 px-3 py-1">
                            <div className={isSelected ? 'w-[140px]' : 'w-full'}>
                                <p className="font-normal text-eerie-black text-xs sm:text-sm">Traffic Conversion</p>
                                <p className="text-eerie-black/50 text-xs font-normal mt-1">
                                    <span
                                        className="text-[#6391BC] font-semibold text-base sm:text-xl">{item?.value ?? '-'}</span>%
                                </p>
                            </div>
                            <AnimatePresence mode="wait">
                                {isSelected && (
                                    <motion.div
                                        key="modal"
                                        initial={{opacity: 0}}
                                        animate={{opacity: 1}}
                                        exit={{opacity: 0}}
                                        transition={{duration: 0.3}}
                                        className="flex items-center gap-2"
                                    >
                                        <div className="w-1 h-7 border-l border-black/20"></div>
                                        <div className="ps-2">
                                            <p className="font-normal text-eerie-black text-sm">Traffic Loss</p>
                                            <p className="text-eerie-black/50 text-xs font-normal mt-1">
                                                <span
                                                    className="text-deep-saffron font-semibold text-xl">{item?.loss ?? '-'}</span>%
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <AnimatePresence mode="wait">
                            {isSelected && (
                                <motion.div
                                    key="modal"
                                    initial={{opacity: 0, height: 0}}
                                    animate={{opacity: 1, height: 'auto'}}
                                    exit={{opacity: 0, height: 0}}
                                    transition={{duration: 0.4}}
                                    className="border border-black/20 m-2 px-1 py-1 rounded-lg overflow-hidden"
                                >
                                    <p className="mb-0 text-sm font-normal text-eerie-black">Key Insights</p>
                                    <p className="mb-0 font-medium text-sm mt-2 text-eerie-black">{item?.text}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </foreignObject>
            </g>
        );
    };


    const CustomFunnelShape = (props) => {
        const {x, y, width, height, index, upperWidth, lowerWidth, fill} = props;
        const isSelected = selectedIndex === index;
        const scaleFactor = isSelected ? 1.15 : 1;
        const offsetY = isSelected ? -5 : 0;
        const adjustedUpperWidth = (upperWidth + 20) * scaleFactor;
        const adjustedLowerWidth = (lowerWidth + 20) * scaleFactor;
        const adjustedHeight = height * scaleFactor;
        const centerX = x + width / 2;
        const topLeftX = centerX - adjustedUpperWidth / 2;
        const bottomLeftX = centerX - adjustedLowerWidth / 2;
        const path = `
        M ${topLeftX},${y + offsetY}
        L ${topLeftX + adjustedUpperWidth},${y + offsetY}
        L ${bottomLeftX + adjustedLowerWidth},${y + adjustedHeight + offsetY}
        L ${bottomLeftX},${y + adjustedHeight + offsetY}
        Z
    `;
        return (
            <path
                d={path}
                fill={fill}
                opacity={1}
                stroke="#FFFFFF"
                strokeWidth={15}
                onClick={() => {
                    if (selectedIndex === null || isSelected) {
                        handleSegmentClick(index);
                    }
                }}
            />
        );
    };


    return (
        <div
            className="flex w-[90vw] sm:w-[80vw] md:w-[50vw] lg:w-[40vw] xl:w-[32vw] h-[55vh] sm:h-[55vh] md:h-[50vh] relative">
            <div className="w-full h-full">
                <ResponsiveContainer>
                    <FunnelChart layout="horizontal">
                        <Funnel
                            dataKey="value"
                            data={data}
                            isAnimationActive
                            onClick={(entry, index) => handleSegmentClick(index)}
                            className="funnel-clickable"
                            lastShapeType="rectangle"
                            orientation="horizontal"
                            shape={(props) => (
                                <CustomFunnelShape {...props} />
                            )}
                        >
                            <LabelList
                                dataKey="value"
                                position="middle"
                                content={(props) => {
                                    const {index, x, y, name, width, height} = props;
                                    const isHidden = selectedIndex !== null && selectedIndex !== index;

                                    return (
                                        <>
                                            <text
                                                x={x + width / 2}
                                                y={y + height / 2}
                                                fill={selectedIndex === index ? '#FFFFFF' : '#353535'}
                                                fontSize={window.innerWidth < 1445 ? window.innerWidth < 768 ? 12 : 14 : 16}
                                                fontWeight="500"
                                                textAnchor="middle"
                                                dominantBaseline="middle"
                                                opacity={selectedIndex !== null ? selectedIndex === index ? 1 : 0.1 : 1}
                                                style={{cursor: 'pointer'}}
                                                onClick={() => {
                                                    handleSegmentClick(index);
                                                }}
                                            >
                                                {name}
                                            </text>

                                            {!isHidden && (
                                                <CustomTooltipBox
                                                    x={x}
                                                    y={y}
                                                    width={width}
                                                    height={height}
                                                    index={index}
                                                />
                                            )}
                                        </>
                                    );
                                }}
                            />
                        </Funnel>
                    </FunnelChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
