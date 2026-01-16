"use client"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LabelList, Tooltip, Legend } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';

// #region Sample data
const data = [
    {
        month: "Sep",
        revenue: 6901,
        leads: 6000,
        loss: 2200
    },
    {
        month: "Oct",
        revenue: 11035,
        leads: 8200,
        loss: 5200
    },
    {
        month: "Nov",
        revenue: 9288,
        leads: 5000,
        loss: 7400
    },
];
const PriceLabel = ({ x, y, value }) => {
    return (
        <g>
            <rect
                x={x - 17}
                y={y - 28}
                width="50"
                height="20"
                rx="6"
                fill="#f02287"
            />
            <text
                x={x + 8}
                y={y - 13}
                fill="#ffffff"
                fontSize="10"
                textAnchor="middle"
                fontWeight="300"
            >
                ${value.toLocaleString()}
            </text>
        </g>
    );
};


// #endregion
const SimpleBarChart = () => {
    return (
        <div className="flex-1 h-full bg-transparent">
            <ResponsiveContainer width="100%" height={180}>
                <BarChart data={data} barGap={2}>

                    {/* Stripe Pattern */}
                    <defs>
                        <pattern
                            id="stripe"
                            width="6"
                            height="6"
                            patternUnits="userSpaceOnUse"
                            patternTransform="rotate(45)"
                        >
                            <rect width="3" height="6" fill="#d1d5db" />
                        </pattern>
                    </defs>

                    <XAxis dataKey="month" axisLine={false}
                        tickLine={false} tick={{ fill: "#9ca3af" }} />
                    <YAxis
                        orientation="right"
                         ticks={[0,4000, 7500, 11000, 14500]}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#9ca3af", fontSize: 12 }}
                        tickFormatter={(v) => `$${v.toLocaleString()}`}
                    />



                    {/* STRIPED BAR */}

                    <CartesianGrid stroke="#ffffff"
                        strokeWidth={1}
                        vertical={false} />
                    <Bar
                        dataKey="revenue"
                        fill="url(#stripe)"
                        radius={[8, 8, 0, 0]}
                    >
                        <LabelList content={<PriceLabel />} />



                    </Bar>

                    {/* SOLID BAR */}
                    <Bar
                        dataKey="leads"
                        fill="#e5e7eb"
                        radius={[8, 8, 0, 0]}
                    />
                    <Bar
                        dataKey="loss"
                        fill="#e5e7eb"
                        radius={[8, 8, 0, 0]}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default SimpleBarChart;