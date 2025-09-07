import React from 'react'
import { BiLogoFacebook, BiLogoInstagramAlt, BiLogoTwitter, BiLogoYoutube } from 'react-icons/bi'
import { BiSolidSend } from 'react-icons/bi'
import { AiOutlineCopyright } from 'react-icons/ai'
import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
    return (
        <div className='bg-[#232233] flex flex-col items-center md:pt-40'>
            <div className='flex flex-col p-5 md:flex-row md:items-center md:justify-between'>
                <div className='md:w-2/5'>
                    <div>
                        <h1 className='font-inter text-2xl brandNameFooter text-[#3C3C3C] flex'>Tammy <h1 className='text-[#FCC647]'>Food</h1></h1>
                        <p className='text-white font-inter text-sm brandCaptionFooter'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
                    </div>
                    <div className='flex items-center my-3 text-white w-1/2 justify-between'>
                        <div className='border-r-2 border-white px-3'>
                            <BiLogoFacebook className='transition-colors hover:text-[#FEB918] cursor-pointer' />
                        </div>
                        <div className='border-r-2 border-white px-3'>
                            <BiLogoInstagramAlt className='transition-colors hover:text-[#FEB918] cursor-pointer' />
                        </div>
                        <div className='border-r-2 border-white px-3'>
                            <BiLogoTwitter className='transition-colors hover:text-[#FEB918] cursor-pointer' />
                        </div>
                        <div className='border-r-2 border-white px-3'>
                            <BiLogoYoutube className='transition-colors hover:text-[#FEB918] cursor-pointer' />
                        </div>
                    </div>
                </div>
                <div className='md:w-1/5'>
                    <h1 className='font-segeo text-2xl text-white quickAccessLinksHeader'>quick link</h1>
                    <ul className='mx-2 my-3'>
                        <li className='font-segeo text-sm cursor-pointer transition-colors hover:text-[#c4c1c1] text-white quickAccessLinks'>
                            <Link to="/">
                                About Us
                            </Link></li>
                        <li className='font-segeo text-sm cursor-pointer transition-colors hover:text-[#c4c1c1] text-white quickAccessLinks'>
                            <Link to="contactUs">
                                Contact Us
                            </Link></li>
                        <li className='font-segeo text-sm cursor-pointer transition-colors hover:text-[#c4c1c1] text-white quickAccessLinks'>
                            <Link to="">
                                Blog
                            </Link></li>
                        <li className='font-segeo text-sm cursor-pointer transition-colors hover:text-[#c4c1c1] text-white quickAccessLinks'>
                            <Link to="login">
                                Accounts
                            </Link></li>
                    </ul>
                </div>
                <div className='md:w-2/5'>
                    <h1 className='font-segeo text-2xl text-white quickAccessLinksHeader'>news letter</h1>
                    <p className='text-white font-inter text-sm w-full brandCaptionFooter'>Subscribe our newsletter to get our latest update & news</p>
                    <div className='flex bg-white w-fit rounded-lg p-[2px] my-3'>
                        <input type="text" className='text-sm px-3 focus:outline-none' placeholder='Your email address' />
                        <button className='w-fit h-fit p-2 bg-[#FEB918] rounded-lg text-white transition-colors hover:text-[#FEB918] hover:bg-white'><BiSolidSend /></button>
                    </div>
                </div>
            </div>
            <div className='flex flex-col items-center justify-center py-3 text-white font-inter text-xs copyRightCaptFooter border-t-2 border-white w-5/6'>
                <span className='flex justify-center items-center space-x-2'>
                    <AiOutlineCopyright /> <p>Copyright 2023 . All Right Reserved.</p>
                </span>
                <hr className='bg-white' />
                <p>developer : mahdi asadollahi</p>
            </div>
        </div>
    )
}