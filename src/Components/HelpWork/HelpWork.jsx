import React from 'react'
import './HelpWork.css'
import OptionBox from '../OptionBox/OptionBox'
import { BsNewspaper } from 'react-icons/bs'
import { BsTruck } from 'react-icons/bs'
import { RiMoneyDollarCircleLine } from 'react-icons/ri'

export default function HeloWork() {
    return (
        <div className='mt-12 w-full flex flex-col items-center justify-center md:my-12'>
            <div className='flex flex-col items-center justify-center'>
                <h1 className='text-[#3C3C3C] font-segeo text-4xl appOptionSectionHeader'>How it works</h1>
                <p className='font-inter text-[#667085] text-sm appOptionSectionPara mt-2'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                    <br /> Lorem Ipsum has been the industry</p>
            </div>

            <div className='flex flex-col items-center justify-around md:flex-row my-10'>
                <OptionBox icon={<BsNewspaper size={20} />} bgColor="bg-[#335DFF]" titleHeader="Order Now" title="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry" />
                <OptionBox icon={<BsTruck size={20} />} bgColor="bg-[#F6CA00]" titleHeader="Get Delivery" title="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry" />
                <OptionBox icon={<RiMoneyDollarCircleLine size={20} />} bgColor="bg-[#0BD28E]" titleHeader="Payment" title="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry" />
            </div>

        </div>
    )
}