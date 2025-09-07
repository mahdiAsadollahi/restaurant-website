import React, { useEffect } from 'react'
import FoodProductInCart from '../../Components/FoodProductInCart/FoodProductInCart'
import { useState } from 'react'
import userCartContext from '../../Contexts/userCartContext'
import { AiOutlineArrowRight } from 'react-icons/ai'

export default function UserCart() {

  const [userCart, setUserCart] = useState([])
  const [needUpdate, setNeedUpdate] = useState(false)
  const [finalPrice, setFinalPrice] = useState(0)

  useEffect(() => {
    let userCart = localStorage.getItem('userCart')
    userCart === null ? localStorage.setItem('userCart', '[]') : false
    calculateFinalPriceFunc()
    setNeedUpdate(false)
  }, [needUpdate])

  const calculateFinalPriceFunc = () => {
    setUserCart(JSON.parse(localStorage.getItem('userCart')))
    let totalPrice = 0
    let sum = 0
    userCart.forEach(item => {
      sum += item[0].price * item[1]
    })
    totalPrice += sum
    setFinalPrice(totalPrice)
  }


  return (
    <userCartContext.Provider value={{ needUpdate, setNeedUpdate }}>
      <div>
        <div className='p-3 md:p-5 space-y-5'>
          <div>
            <h1 className='text-xl font-bold font-inter text-blue-500 mt-2 pl-3'>Cart</h1>
            <p className='text-xs text-gray-500 font-inter pl-3'>you have {userCart.length} item in your cart</p>
          </div>

          <div className='flex flex-col space-y-5'>
            {
              userCart === null ? (
                <h1 className='text-2xl text-red-600 font-bold text-center bg-white p-5 rounded-lg'>Cart is empty !</h1>
              ) : userCart.length ? (
                userCart.map(product => (
                  <FoodProductInCart key={product[0].id} product={product[0]} name={product[0].name} count={product[1]} price={product[0].price} image={product[0].image} />
                ))
              ) : (
                <h1 className='text-2xl text-red-600 font-bold text-center bg-white p-5 rounded-lg'>Cart is empty !</h1>
              )
            }

          </div>

          <span className='flex items-center justify-around px-4 py-2 bg-green-600 rounded-lg'>
            <p className='font-inter font-medium text-white text-xl'>
              {
                userCart === null ? 'cart is empty' : userCart.length ? `total : ${finalPrice.toFixed(2)}$` : 'cart is empty'
              }
            </p>

            <button disabled={userCart === null ? true : userCart.length ? false : true} className='disabled:opacity-50 disabled:hover:bg-white disabled:hover:text-gray-900 disabled:hover:cursor-not-allowed bg-white font-inter text-gray-900 border-white border-[1px] transition-colors hover:bg-transparent hover:text-white px-5 py-2 rounded-lg flex items-center'>
              checkout
              <AiOutlineArrowRight className='mx-2' />
            </button>
          </span>

        </div>
      </div>
    </userCartContext.Provider>
  )
}