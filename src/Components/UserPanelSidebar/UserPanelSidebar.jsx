import React, { useRef } from 'react'
import { AiOutlineMenu } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import { BsFillCartFill } from "react-icons/bs";
import { MdAccountCircle } from "react-icons/md";
import { HiHome } from 'react-icons/hi'
import { RiBankCardFill } from "react-icons/ri";
import { PiUsersThreeFill } from "react-icons/pi";
import { MdFastfood } from "react-icons/md";
import { FaUserCircle } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { RiHomeSmileFill } from 'react-icons/ri'
import { BiSolidExit } from 'react-icons/bi'

export default function UserPanelSidebar() {

    let navigate = useNavigate()

    const menu = useRef()

    const menuClickHandler = () => {
        menu.current.classList.toggle("hidden")
    }

    const logOutUser = () => {
        localStorage.removeItem('userKey')
        navigate('/login')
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
                <Link to="account" className='flex p-2 transition-colors hover:text-blue-600 hover:bg-gray-300 items-center rounded-lg font-inter text-sm text-gray-600'>
                    <FaUserCircle className='mr-2 text-xl' />
                    Account info
                </Link>
                <Link to="cart" className='flex p-2 transition-colors hover:text-blue-600 hover:bg-gray-300 items-center rounded-lg font-inter text-sm text-gray-600'>
                    <FaShoppingCart className='mr-2 text-xl' />
                    Cart
                </Link>
                <button
                    className='flex p-2 transition-colors hover:text-red-600 hover:bg-gray-300 items-center rounded-lg font-inter text-sm text-gray-600'
                    onClick={() => logOutUser()}
                >
                    <BiSolidExit className='mr-2 text-xl' />
                    Logout
                </button>
            </div>
        </div >
    )
}
