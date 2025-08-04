import React, { useState } from 'react'
import {
    Bar,
    CartesianGrid,
    ComposedChart,
    ResponsiveContainer,
    LabelList,
    XAxis,
    YAxis
} from "recharts";

export default function VerticalLinBarChart({ data, title = '', styles, subComponent = false }) {
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const CustomBarWithLine = (props) => {
        const { x, y, width, height, fill, index } = props;
        const lineColor = '#437AAF';

        return (
            <g
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
            >
                <rect
                    x={x + 1}
                    y={y}
                    width={width}
                    height={height}
                    fill={fill}
                    rx={0}
                    ry={0}
                />
                <rect
                    x={x + width - 1}
                    y={y}
                    width={3}
                    height={height}
                    fill={lineColor}
                />
            </g>
        );
    };

    const CustomLabel = (props) => {
        const { x, y, width, value, payload } = props;
        const paddingX = 22;
        const paddingY = 16;
        const fontSize = subComponent ? 18 : 14;
        const labelText = `${value}%`;
        const subText = payload?.text || '';
        const showSubText = subComponent && subText;

        // Split subText into two lines (simple split by word count)
        const maxCharsPerLine = 35;
        const subTextLines = showSubText
            ? subText.length > maxCharsPerLine
                ? [
                    subText.slice(0, maxCharsPerLine),
                    subText.slice(maxCharsPerLine)
                ]
                : [subText]
            : [];

        const textWidth = Math.max(
            labelText.length,
            ...subTextLines.map(line => line.length)
        ) * 7.5;

        const textHeight = fontSize;
        const boxHeight = showSubText
            ? textHeight + paddingY * 2 + subTextLines.length * (fontSize - 1 + 4)
            : textHeight + paddingY * 2;

        const labelX = subComponent ? x + 30 : x + width - textWidth - paddingX * 2 - 10;
        const labelY = subComponent ? y - boxHeight + 120 : y + 5;
        const textX = subComponent ? x + 25 + paddingX : x + width - textWidth - paddingX - 10;
        const labelTextY = subComponent ? y + 42 + fontSize : y + fontSize + paddingY + 3;

        return (
            <g>
                <rect
                    x={labelX}
                    y={labelY}
                    width={textWidth + paddingX * 2}
                    height={boxHeight}
                    fill="#FFFFFF"
                    stroke="#00000033"
                    rx={7}
                    ry={7}
                />
                <text
                    x={textX}
                    y={labelTextY}
                    fill="#000000"
                    fontWeight="600"
                    fontSize={fontSize}
                >
                    {labelText}
                </text>
                {showSubText &&
                    subTextLines.map((line, i) => (
                        <text
                            key={i}
                            x={textX}
                            y={labelTextY + (i + 1) * (fontSize - 1 + 4)}
                            fill="#000000"
                            fontWeight="300"
                            fontSize={13}
                        >
                            {line.trim()}
                        </text>
                ))}
            </g>
        );
    };

    return (
        <>
            <ResponsiveContainer height={styles.height}>
                <ComposedChart
                    layout="vertical"
                    data={data}
                    margin={{ left: 40 }}
                >
                    <defs>
                        <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#FFFFFFD6" />
                            <stop offset="100%" stopColor="#437AAFD6" />
                        </linearGradient>
                    </defs>

                    <CartesianGrid stroke="#BFBFBF" horizontal={false} strokeDasharray="4 2" />
                    <XAxis
                        type="number"
                        orientation='top'
                        domain={[0, 100]}
                        ticks={[0, 20, 40, 60, 80, 100]}
                        tickFormatter={(value) => `${value}%`}
                        axisLine={false}
                        tickLine={false}
                        tick={({ x, y, payload }) => {
                            const isLastTick = payload.value === 100;
                            return (
                                <text
                                    x={x + (isLastTick ? 14 : 0)}
                                    y={y}
                                    textAnchor="middle"
                                    fill="#000000B2"
                                    fontSize={12}
                                    fontWeight={400}
                                    fontFamily="Inter, sans-serif"
                                >
                                    {payload.value}%
                                </text>
                            );
                        }}
                    />
                    <YAxis
                        dataKey="name"
                        type="category"
                        padding={{ top: 10 }}
                        tickLine={false}
                        axisLine={{ stroke: '#808080', strokeWidth: 2 }}
                        tickCount={0}
                       tick={{
                           fontSize: 14,
                           fontWeight: 400,
                           fill: '#000000B2',
                           fontFamily: 'Inter, sans-serif',
                           textAnchor: 'start',
                           dx: -90,
                           width: 100,
                       }}
                    />
                    <Bar
                        dataKey="value"
                        barSize={styles.barSize}
                        fill="url(#barGradient)"
                        shape={(barProps) => <CustomBarWithLine {...barProps} />}
                    >
                        {hoveredIndex !== null && (
                        <LabelList
                            dataKey="value"
                            content={(labelProps) =>
                                labelProps.index === hoveredIndex
                                    ? <CustomLabel {...labelProps} payload={data[labelProps.index]} />
                                    : null
                            }
                        />
                    )}
                    </Bar>
                </ComposedChart>
            </ResponsiveContainer>

            {title === 'People' && (
                <div className='text-raisin-black text-base flex justify-center items-center font-normal gap-1 mt-4'>
                    Connection Attempts: <span className='font-bold'>4/4</span>
                </div>
            )}
            {title === 'Process' && (
                <div className='text-raisin-black text-base flex justify-center items-center font-normal gap-1 mt-4'>
                    Connection Attempts: <span className='font-bold'>10/12</span>
                </div>
            )}
            {title === 'Product' && (
                <div className='text-raisin-black text-base flex justify-center items-center font-normal gap-1 mt-4'>
                    Connection Attempts: <span className='font-bold'>4/4</span>
                </div>
            )}
        </>
    );
}
