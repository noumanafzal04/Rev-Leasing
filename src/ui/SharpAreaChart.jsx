import React from 'react'
import {Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis} from "recharts";

export default function SharpAreaChart({data, styles}) {

    const CustomDot = (props) => {
        const {cx, cy} = props;
        return (
            <circle
                cx={cx}
                cy={cy}
                r={5}
                fill="#437AAF"
                stroke="#fff"
                strokeWidth={0}
            />
        );
    };


    return (
        <div style={{width: '100%', height: styles.height}}>
            <ResponsiveContainer>
                <AreaChart
                    width={500}
                    height={400}
                    data={data}
                    margin={{
                        left: -10,
                    }}
                >
                    <defs>
                        <linearGradient id="barGradient" x1="1" y1="1" x2="1" y2="0">
                            <stop offset="0%" stopColor="#FFFFFFD6"/>
                            <stop offset="100%" stopColor="#437AAFD6"/>
                        </linearGradient>
                    </defs>

                    <CartesianGrid stroke="#D2D2D266" />

                    <XAxis dataKey="name" axisLine={false}
                           type="category"
                           tick={{
                               fontSize: 12,
                               fontWeight: 400,
                               fill: '#667085',
                           }}
                           tickLine={{
                               stroke: '#D2D2D266',
                               strokeWidth: 1,
                           }}
                    />

                    <YAxis
                        domain={[1.0, 5.0]}
                        ticks={[1.0, 2.0, 3.0, 4.0, 5.0]}
                        axisLine={false}
                        tickFormatter={(value) => `${value}.0`}
                        tick={{
                            fontSize: 12,
                            fontWeight: 400,
                            fill: '#667085',
                        }}
                        tickLine={{
                            stroke: '#D2D2D266',
                            strokeWidth: 1,
                        }}
                    />

                    <Area type="linear" dataKey="value" fill="url(#barGradient)" stroke='#437AAF' strokeWidth={2}
                          dot={<CustomDot/>}/>

                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}
