import React from 'react'
import { MdEmail } from 'react-icons/md'
import { IoIosCall } from 'react-icons/io'
import './ContactBox.css'

export default function ContactBox() {
    return (
        <div className='mainContainer bg-white flex flex-col items-center justify-center md:flex-row md:justify-around md:py-5 h-fit md:relative md:top-[16vh] rounded-lg p-3 m-5'>
            <div className='flex items-center my-4 py-4'>
                <div className='bg-[#FEB918] mr-2 rounded-full p-3 md:p-4 text-3xl w-fit text-white'>
                    <MdEmail />
                </div>
                <h2 className='font-inter contactFont text-xl md:text-2xl text-[#232233]'>info@youremail.com</h2>
            </div>
            <div className='flex items-center my-4 py-4'>
                <div className='bg-[#FEB918] mr-2 rounded-full p-3 md:p-4 text-3xl w-fit text-white'>
                    <IoIosCall />
                </div>
                <h2 className='font-inter contactFont text-xl md:text-2xl text-[#232233]'>+880 321 655 9985</h2>
            </div>
        </div>
    )
}