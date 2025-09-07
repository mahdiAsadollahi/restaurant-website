import React from 'react'
import { BsPersonCircle } from 'react-icons/bs'
import { AiFillEdit } from 'react-icons/ai'

export default function UserInfoBox({ icon, title, name }) {

    return (
        <div className=' flex flex-col'>
            <p className='text-sm flex items-center font-inter font-bold text-gray-600'>
                {icon}
                {title} :
            </p>
            <span className='flex items-center justify-between'>
                <p className='text-xl mx-4 font-inter font-bold text-gray-800'>
                    {name}
                </p>
            </span>
        </div>
    )
}
