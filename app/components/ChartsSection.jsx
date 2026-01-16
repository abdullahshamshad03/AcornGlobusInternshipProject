"use client"
import React from 'react'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from "recharts";

const ChartsSection = () => {
    const data = [
        { name: "W1", value: 200 },
        { name: "W2", value: 400 },
        { name: "W3", value: 350 },
        { name: "W4", value: 500 },
    ];
    return (
        <div className="bg-white p-4 rounded-xl shadow h-72">
            <h3 className="font-semibold mb-2">Sales Dynamic</h3>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Line dataKey="value" strokeWidth={2} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}

export default ChartsSection