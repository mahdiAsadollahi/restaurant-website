import React, { useRef } from 'react'
import './Navbar.css'
import MenuIcon from '../MenuIcon/MenuIcon'
import { Link } from 'react-router-dom'

export default function Navbar() {

    const menu = useRef()

    const menuClickHandler = () => {
        menu.current.classList.toggle("block")
    }

    return (
        <div className='sm:flex sm:items-center sm:justify-between md:w-full'>
            <div className='mobileVMenu'>
                <h1 className='logoText font-segeo700 text-[#3C3C3C]'>Tammy<h1 className='text-[#FCC647]'>Food</h1></h1>

                <button className='sm:hidden' onClick={() => menuClickHandler()}><MenuIcon /></button>
            </div>

            <ul className='menuList sm:bg-[#FFFBF3] md:bg-transparent sm:flex sm:justify-around' ref={menu}>
                <li><Link to="/" className='segeo700 sm:mx-2 md:mx-4 font-segeo700 font-bold'>Home</Link></li>
                <li><Link to="#" className='segeo700 sm:mx-2 md:mx-4 font-segeo700 font-bold'>About us</Link></li>
                <li><Link to="/contactUS" className='segeo700 sm:mx-2 md:mx-4 font-segeo700 font-bold'>Contact Us</Link></li>
                <li><Link to="#" className='segeo700 sm:mx-2 md:mx-4 font-segeo700 font-bold'>Blog</Link></li>
                <li><Link
                    to={
                        localStorage.getItem('userKey') !== null ? '/userPanel' : localStorage.getItem('adminKey') !== null ? '/cms' : '/login'
                    }
                    className='segeo700 sm:mx-2 md:mx-4 font-segeo700 font-bold'>Account</Link></li>
            </ul>

        </div>
    )
}