import React from 'react'
import { IoMdAddCircle } from 'react-icons/io'
import { CiMenuKebab } from 'react-icons/ci'

export default function StatisticsBox({ title, count, color }) {
    return (
        <div className={`${color} p-6 flex flex-col rounded-lg w-fit space-y-6`}>
            <div className='flex items-center justify-between'>
                <h4 className='text-sm font-bold text-white font-inter'>{title}</h4>
                <CiMenuKebab className='text-white font-bold text-xl rotate-90' />
            </div>
            <h1 className='text-2xl font-bold text-white font-inter text-center'>{count}</h1>
            <div className='flex items-center space-x-3'>
                <button className='text-white text-2xl bg-gray-500 bg-opacity-25 p-2 rounded-full cursor-pointer transition-all hover:bg-opacity-50'>
                    <IoMdAddCircle />
                </button>
                <button className='text-white text-sm font-bold bg-gray-500 bg-opacity-25 px-4 py-2 rounded-full cursor-pointer transition-all hover:bg-opacity-50'>
                    View All
                </button>
            </div>
        </div>
    )
}
