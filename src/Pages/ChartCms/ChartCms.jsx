import React from 'react'
import Chart from '../../Components/Chart/Chart'
import StatisticsBox from '../../Components/StatisticsBox/StatisticsBox'
import {
    yearsData,
    sixMonthData,
    monthData
} from '../../Data/Data'
import { CiMenuKebab } from 'react-icons/ci'
import { useState } from 'react'

export default function ChartCms() {

    const [isActive, setIsActive] = useState(1)

    return (
        <div className='py-4 px-3 flex flex-col gap-y-8'>
            <div className='flex flex-wrap gap-3 md:gap-x-12 gap-y-5 justify-center items-center'>
                <StatisticsBox title="Pages" count="15" color="bg-lime-500" />
                <StatisticsBox title="Products" count="65" color="bg-violet-600" />
                <StatisticsBox title="Users" count="674" color="bg-red-500" />
                <StatisticsBox title="Orders" count="961" color="bg-sky-400" />
                <StatisticsBox title="Categories" count="11" color="bg-gray-900" />
                <StatisticsBox title="Comments" count="725" color="bg-emerald-500" />
            </div>

            <div className='px-3 py-4 bg-white w-full rounded-lg'>
                <div className='flex justify-between items-center'>
                    <h1 className='font-bold text-gray-600 p-2'>Sale statistics</h1>
                    <div className='flex space-x-5'>
                        <h1
                            className={`font-bold p-2 text-xs md:text-base transition-colors cursor-pointer hover:text-blue-600 ${isActive === 1 ? 'text-blue-600' : 'text-gray-600'}`}
                            onClick={() => setIsActive(1)}
                        >Month</h1>
                        <h1
                            className={`font-bold p-2 text-xs md:text-base transition-colors cursor-pointer hover:text-blue-600 ${isActive === 2 ? 'text-blue-600' : 'text-gray-600'}`}
                            onClick={() => setIsActive(2)}
                        >6 Month</h1>
                        <h1
                            className={`font-bold p-2 text-xs md:text-base transition-colors cursor-pointer hover:text-blue-600 ${isActive === 3 ? 'text-blue-600' : 'text-gray-600'}`}
                            onClick={() => setIsActive(3)}
                        >Year</h1>
                    </div>
                    <CiMenuKebab className='text-gray-600 font-bold text-xl' />
                </div>
                <hr className='border-[1px] border-gray-300' />


                {
                    isActive === 1 ? (
                        <Chart data={monthData} dataKeyLine="Sale" dataKeyXAxis="name" />
                    ) : isActive === 2 ? (
                        <Chart data={sixMonthData} dataKeyLine="Sale" dataKeyXAxis="name" />
                    ) : (
                        <Chart data={yearsData} dataKeyLine="Sale" dataKeyXAxis="name" />
                    )
                }

            </div>
        </div>
    )
}
