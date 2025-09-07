import React from 'react'

export default function OptionBox({ icon, bgColor, titleHeader, title }) {
    return (
        <div className='flex flex-col items-center justify-between w-3/5 my-8 md:mx-8 md:w-fit'>
            <div className={`icon ${bgColor} p-4 text-white w-fit rounded-full`}>
                {icon}
            </div>
            <h1 className='text-[#3C3C3C] font-inter optionHeaders text-base my-4'>{titleHeader}</h1>
            <p className='text-[#667085] font-inter optiontitles text-sm text-center'>{title}</p>
        </div>
    )
}
