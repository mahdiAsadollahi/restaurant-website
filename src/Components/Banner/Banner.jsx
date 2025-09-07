import React from 'react'
import './Banner.css'

export default function Banner() {
    return (
        <div className='bg-[#FFFBF3] flex flex-col md:flex-row md:justify-between md:items-center my-3 p-4'>
            <div className='hidden md:block md:w-1/3 h-full'>
                <img src="/9.png" alt="Banner Image" />
            </div>
            <div className='flex flex-col items-start justify-center md:w-2/4 md:mx-12'>
                <div className='top-lable font-inter mb-5'>
                    Our Target
                </div>
                <h1 className='font-segeo text-[#535353] headerForBanner text-2xl md:text-4xl'>We Earn Your Trust and are <br /> Diligent in Your Case</h1>
                <p className='font-inter text-sm md:text-base py-3 text-[#667085] paraForBanner'>
                    When an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting,

                    It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                </p>

                <button className='bg-[#FCC647] text-white font-inter text-sm py-2 px-4 rounded-lg btnBanner'>Order Now</button>
            </div>
        </div>
    )
}