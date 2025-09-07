import React, { useRef } from 'react'
import { AiOutlineMenu } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import { PiUsersThreeFill } from "react-icons/pi";
import { MdFastfood } from "react-icons/md";
import { BiSolidMessageSquareDots } from "react-icons/bi";
import { HiChartBar } from "react-icons/hi";
import { RiHomeSmileFill } from 'react-icons/ri'
import { BiSolidExit } from 'react-icons/bi'

export default function CmsSidebar() {


    const menu = useRef()
    let navigate = useNavigate()

    const menuClickHandler = () => {
        menu.current.classList.toggle("hidden")
    }

    const logOutAdmin = () => {
        localStorage.removeItem("adminKey")
        navigate("/")
    }

    return (
        <div className="md:w-1/5 p-5 md:p-0">
            <button onClick={() => menuClickHandler()} className="md:hidden">
                <AiOutlineMenu className="text-3xl" />
            </button>
            <div className="w-full md:w-1/5 hidden p-5 bg-white rounded-lg md:rounded-none md:fixed md:h-[100vh] md:flex md:flex-col space-y-5 md:overflow-auto" ref={menu}>
                <h1 className='font-inter font-bold py-3'>Dashboard</h1>
                <Link to="/" className='flex p-2 transition-colors hover:text-blue-600 hover:bg-gray-300 items-center rounded-lg font-inter text-sm text-gray-600'>
                    <RiHomeSmileFill className='mr-2 text-xl' />
                    Home
                </Link>
                <Link to="messages" className='flex p-2 transition-colors hover:text-blue-600 hover:bg-gray-300 items-center rounded-lg font-inter text-sm text-gray-600'>
                    <BiSolidMessageSquareDots className='mr-2 text-xl' />
                    Messages
                </Link>
                <Link to="chart" className='flex p-2 transition-colors hover:text-blue-600 hover:bg-gray-300 items-center rounded-lg font-inter text-sm text-gray-600'>
                    <HiChartBar className='mr-2 text-xl' />
                    Statistics
                </Link>
                <Link to="users" className='flex p-2 transition-colors hover:text-blue-600 hover:bg-gray-300 items-center rounded-lg font-inter text-sm text-gray-600'>
                    <PiUsersThreeFill className='mr-2 text-xl' />
                    Users
                </Link>
                <Link to="products" className='flex p-2 transition-colors hover:text-blue-600 hover:bg-gray-300 items-center rounded-lg font-inter text-sm text-gray-600'>
                    <MdFastfood className='mr-2 text-xl' />
                    Products
                </Link>
                <button
                    className='flex p-2 transition-colors hover:text-red-600 hover:bg-gray-300 items-center rounded-lg font-inter text-sm text-gray-600'
                    onClick={() => logOutAdmin()}
                >
                    <BiSolidExit className='mr-2 text-xl' />
                    Logout
                </button>
            </div>
        </div >
    )
}
