import React from 'react'
import Navbar from '../Navbar/Navbar'
import './Header.css'
import { FiPlayCircle } from 'react-icons/fi'

export default function Header() {
    return (
        <div className='bg-[#FFFBF3] h-fit'>
            <Navbar />

            <div className='main-conteiner pb-4'>
                <div className='md:w-1/3 md:ml-3'>
                    <div className='top-lable font-inter mb-5'>
                        Fast Delivery
                    </div>
                    <h1 class="text font-segeo text-5xl mb-5">
                        Discover Your Favourite <br /> Food and <span>Test Forever</span>
                    </h1>


                    <p className='font-inter paragraph text-base mb-8'>
                        Lorem Ipsum is simply dummy text of the printing and typesetting <br /> industry. Lorem Ipsum has been the industry's standard dummy <br /> text ever since the 1500s.
                    </p>

                    <div className='flex items-center'>
                        <button>
                            <div className='font-inter text-lg bg-[#FFC12F] text-white start-btn mr-3 transition-colors cursor-pointer hover:text-black'>
                                Get Started
                            </div>
                        </button>
                        <button>
                            <div className='flex items-center justify-center font-inter info-btn text-lg transition-colors cursor-pointer hover:text-slate-500'>
                                <FiPlayCircle className='text-[#FFC12F]' />
                                More Information
                            </div>
                        </button>
                    </div>

                </div>

                <div className='md:w-2/3 hidden md:block imageContainer'>
                    <img src="/13.png" className='w-full'/>
                </div>
            </div>
        </div>
    )
}
