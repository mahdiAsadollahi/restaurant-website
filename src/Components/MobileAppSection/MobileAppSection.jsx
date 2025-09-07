import React from 'react'
import './MobileAppSection.css'

export default function MobileAppSection() {
    return (
        <div className='my-4 p-4 flex flex-col items-center justify-start md:flex-row'>
            <div className='md:w-1/2'>
                <h1 className='font-segeo pt-3 text-2xl md:text-4xl text-[#3C3C3C] headerMobileAppSec'>To Get 15% Discount <br /> Download The App</h1>
                <p className='font-inter text-sm md:text-base py-3 text-[#667085] paraMobileAppSec'>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                </p>
                <div className='flex'>

                    <a href="#"><img src="/10.png" className='mx-2' alt="download App Links Images" /></a>
                    <a href="#"><img src="/11.png" className='mx-2' alt="download App Links Images" /></a>

                </div>
            </div>
            <div className='hidden md:w-1/2 md:flex md:items-center md:justify-center bg-[#FEB918] md:rounded-full md:p-5'>
                <img src="/12.png" className='w-[27vw] mobileImage' alt="Mobile Image" />
            </div>
        </div>
    )
}