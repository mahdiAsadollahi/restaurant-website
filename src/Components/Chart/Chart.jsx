import React from 'react'
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts'


export default function Chart({ data, dataKeyLine, dataKeyXAxis }) {
    return (
        <div className='py-4 mx-5  md:p-5'>
            <ResponsiveContainer width="100%" aspect={2}>
                <LineChart data={data}>
                    <Line type="monotone" dataKey={dataKeyLine} stroke='#27b504' />
                    <CartesianGrid stroke='#aba8a7' strokeDasharray="10" />
                    <XAxis dataKey={dataKeyXAxis} />
                    <YAxis />
                    <Tooltip />
                </LineChart>
            </ResponsiveContainer>
        </div>
    )
}
