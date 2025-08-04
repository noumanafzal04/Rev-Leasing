import React, {useState} from 'react'
import {
    Bar,
    BarChart,
    CartesianGrid,
    LabelList,
    Legend,
    Rectangle,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from "recharts";

export default function SimpleLineBarChart({data, styles, hoverCenter, keyInsights}) {
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const CustomBarWithLine = (props) => {
        const {x, y, width, height, fill, index} = props;
        const lineColor = '#437AAF';

        return (
            <g
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
            >
                <rect
                    x={x}
                    y={y - 1}
                    width={width}
                    height={height}
                    fill={fill}
                    rx={0}
                    ry={0}
                />
                {/* Top line */}
                <rect
                    x={x}
                    y={y - 3}
                    width={width}
                    height={3}
                    fill={lineColor}
                />
            </g>
        );
    };

    const CustomLabel = (props) => {
        const { x, y, width, value, payload } = props;

        const boxWidth = 160;
        const paddingY = 12;
        const fontSize = 20;
        const lineHeight = fontSize + 4;
        const labelText = `${value}%`;
        const subText = payload?.text || '';

        // Wrap text within box width
        const wrapText = (text, maxLineWidth) => {
            const words = text.split(' ');
            const lines = [];
            let currentLine = '';

            words.forEach(word => {
                const testLine = currentLine ? `${currentLine} ${word}` : word;
                const testLineWidth = testLine.length * 7.2;

                if (testLineWidth > maxLineWidth) {
                    if (currentLine) lines.push(currentLine);
                    currentLine = word;
                } else {
                    currentLine = testLine;
                }
            });

            if (currentLine) lines.push(currentLine);
            return lines;
        };

        const subTextLines = subText ? wrapText(subText, boxWidth - 20) : [];
        const boxHeight = paddingY * 2 + lineHeight + subTextLines.length * lineHeight;

        // Position logic based on hoverCenter prop
        let labelX;
        if (hoverCenter) {
            labelX = x + (width - boxWidth) / 2;
        } else {
            labelX = window.innerWidth < 1280 ? x + 10 : x + width / 1.2;
        }

        const centerX = labelX + boxWidth / 2;
        const labelY = y + 10;
        const labelTextY = labelY + paddingY + fontSize;

        return (
            <g>
                <rect
                    x={labelX}
                    y={labelY}
                    width={boxWidth}
                    height={boxHeight}
                    fill="#FFFFFF"
                    stroke="#00000033"
                    rx={12}
                    ry={12}
                />
                <text
                    x={centerX}
                    y={labelTextY}
                    textAnchor="middle"
                    fill="#000000"
                    fontWeight="600"
                    fontSize={fontSize}
                >
                    {labelText}
                </text>
                {subTextLines.map((line, i) => (
                    <text
                        key={i}
                        x={centerX}
                        y={labelTextY + (i + 1) * lineHeight}
                        textAnchor="middle"
                        fill="#000000"
                        fontWeight="400"
                        fontSize={12}
                    >
                        {line}
                    </text>
                ))}
            </g>
        );
    };

    return (
        <div style={{width: '100%', height: styles.height, overflow: 'visible', position: 'relative' }}>
            <ResponsiveContainer className='overflow-visible'>
                <BarChart
                    data={data}
                >
                    <defs>
                        <linearGradient id="barGradient" x1="1" y1="1" x2="1" y2="0">
                            <stop offset="0%" stopColor="#FFFFFFD6"/>
                            <stop offset="100%" stopColor="#437AAFD6"/>
                        </linearGradient>
                    </defs>

                    <CartesianGrid stroke={`${keyInsights ? '#00000033' : '#EFEFEF'}`} vertical={false}/>

                    <XAxis dataKey="name"
                           interval={0}
                           allowDataOverflow
                           tickLine={false}
                           axisLine={false}
                           tick={{
                               fontSize: keyInsights ? window.innerWidth < 1445 ? 12 : 14 : 14,
                               fontWeight: 600,
                               fill: '#2E2E2E',
                               textAnchor: 'middle',
                               width: 150,
                           }}
                    />

                    <YAxis
                        ticks={[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]}
                        axisLine={false}
                        tick={{
                            fontSize: 14,
                            fontWeight: 400,
                            fill: '#2E2E2E',
                            dx: -10,
                        }}
                        tickLine={{stroke: '#EFEFEF', strokeWidth: 1}}
                    />

                    <Bar dataKey="value" barSize={styles.barSize} fill="url(#barGradient)"
                         shape={(barProps) => <CustomBarWithLine {...barProps} />} >
                        {hoveredIndex !== null && (
                            <LabelList
                                dataKey="value"
                                content={(labelProps) =>
                                    labelProps.index === hoveredIndex
                                        ? <CustomLabel
                                            {...labelProps}
                                            hoverCenter={hoverCenter}
                                            payload={data[labelProps.index]}
                                        />
                                        : null
                                }
                            />
                        )}
                    </Bar>

                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}
