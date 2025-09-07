import React from 'react'
import userCartContext from '../../Contexts/userCartContext'
import { useState } from 'react'
import { useEffect } from 'react'
import {
    BiSolidUpArrowAlt,
    BiSolidDownArrowAlt
} from 'react-icons/bi'
import { BsTrash } from 'react-icons/bs'

export default function FoodProductInCart({ name, price, count, image, product }) {

    const [productCount, setProductCount] = useState(count)

    const { needUpdate, setNeedUpdate } = React.useContext(userCartContext)

    useEffect(() => {
        setNeedUpdate(true)
    }, [])

    useEffect(() => {
        setInLocalStorageFunc()
    }, [productCount])

    const setInLocalStorageFunc = () => {

        let userCart = JSON.parse(localStorage.getItem('userCart'))
        let findProductInCart = userCart.findIndex(item => item[0].id === product.id)
        userCart[findProductInCart][1] = productCount
        localStorage.setItem('userCart', JSON.stringify(userCart))
    }

    return (
        <div className='bg-white transition-shadow hover:shadow-2xl cursor-pointer rounded-lg py-2 px-3 shadow-lg flex items-center justify-between'>
            <img src={image} alt="food image" className='w-[15%]' />

            <p className='font-inter text-lg font-medium text-gray-800'>{name}</p>

            <div className='flex items-center'>
                <p className='text-lg font-bold text-gray-600 font-inter'>{productCount}</p>
                <div className='flex flex-col justify-between mx-2 space-y-2'>
                    <button
                        className='bg-gray-300 border-[1px] border-gray-300 transition-colors hover:bg-transparent rounded-lg p-1'
                        onClick={() => {
                            setProductCount(prev => prev += 1)
                            setNeedUpdate(true)
                        }
                        }
                    >
                        <BiSolidUpArrowAlt />
                    </button>
                    <button
                        className='bg-gray-300 border-[1px] border-gray-300 transition-colors hover:bg-transparent rounded-lg p-1'
                        onClick={() => {
                            if (productCount <= 1) {
                                setProductCount(1)
                            } else {
                                setProductCount(prev => prev -= 1)
                            }
                            setNeedUpdate(true)
                        }}
                    >
                        <BiSolidDownArrowAlt />
                    </button>
                </div>
            </div>

            <p className='text-sm font-bold text-gray-400 font-inter'>$ {price}</p>

            <button
                className='bg-gray-300 border-[1px] text-lg p-[6.5px] border-gray-300 transition-colors hover:bg-transparent hover:text-gray-400 rounded-lg'
                onClick={() => {
                    let userCart = JSON.parse(localStorage.getItem('userCart'))
                    userCart = userCart.filter(item => item[0].id !== product.id)

                    userCart = JSON.stringify(userCart)
                    localStorage.setItem('userCart', userCart)
                    setNeedUpdate(true)
                }}
            >
                <BsTrash />
            </button>

        </div>
    )
}
