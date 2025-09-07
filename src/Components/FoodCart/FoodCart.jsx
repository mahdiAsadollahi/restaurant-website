import React from 'react'
import './FoodCart.css'
import { BiCartDownload, BiSolidShareAlt } from 'react-icons/bi'
import { Link } from 'react-router-dom'
import LoaderSpinner from '../LoaderSpinner/LoaderSpinner'
import { useState } from 'react'
import { toast } from 'react-toastify'
import ShareProductModal from '../ShareProductModal/ShareProductModal'

export default function FoodCart({ foodObj, id, imageAddress, star, name, desc, price }) {

    const [isImageLoaded, setIsImageLoaded] = useState(false)
    const [showShareModal, setShowShareModal] = useState(false)

    let starArray = []
    for (let i = 1; i <= star; i++) {
        starArray.push(i)
    }

    const imageIsLoadFunc = () => setIsImageLoaded(true)

    const addProductInCArtFunc = (userCart) => {
        userCart = JSON.parse(userCart)
        let findProductInCart = userCart.findIndex(item => item[0].id === foodObj.id)

        if (findProductInCart === -1) {
            let productArrayForAddCart = [foodObj, 1]
            userCart.push(productArrayForAddCart)
        } else {
            userCart[findProductInCart][1] += 1
        }
        userCart = JSON.stringify(userCart)
        localStorage.setItem('userCart', userCart)
    }


    const closeShareModal = () => setShowShareModal(false)

    return (
        <div className='flex flex-col items-center justify-around border-[1px] border-[#70707033] rounded-lg py-5 px-5 transition-colors hover:border-[#F9A755] md:w-3/12 mx-5 my-3'>
            <div className="imageBox my-2">
                <img onLoad={imageIsLoadFunc} src={imageAddress} />

                {
                    !isImageLoaded && (
                        <LoaderSpinner />
                    )
                }


            </div>
            <div className='flex flex-col justify-start'>
                <div className="starBox my-2">
                    {
                        starArray.map(star => (
                            <i class="fa-solid fa-star fa-xs" style={{ color: "#F9A755", }}></i>
                        ))
                    }
                </div>
                <Link to={`product-info?${id}`} className='text-[#3C3C3C] transition-colors hover:text-gray-800 font-segeo text-lg py-2 headerFoodCart'>{name}</Link>
                <p className='font-inter paraFoodCart text-xs text-[#667085] line-clamp-4 '>
                    {desc}
                </p>
            </div>
            <div className='flex justify-between mt-3 w-full'>
                <p className='font-inter text-base text-[#3C3C3C] priceParaFoodCart'>
                    ${price}
                </p>
                <div className="actions flex justify-end">
                    <button
                        className='bg-[#F24D21] p-1 mx-1 text-white rounded-lg cursor-pointer border-2 hover:bg-white hover:border-gray-700 hover:text-gray-700 transition-colors'
                        onClick={() => {

                            let userCart = localStorage.getItem('userCart')
                            if (userCart === null) {
                                localStorage.setItem('userCart', '[]')
                                userCart = localStorage.getItem('userCart')
                                addProductInCArtFunc(userCart)
                            } else {
                                addProductInCArtFunc(userCart)
                            }

                            toast.success("product add :D", {
                                position: toast.POSITION.BOTTOM_LEFT,
                                theme: 'colored'
                            });
                        }}
                    >
                        <BiCartDownload size={22} />
                    </button>
                    <button
                        className='bg-[#3C3C3C] p-1 mx-1 text-white rounded-lg cursor-pointer border-2 hover:bg-white hover:border-gray-700 hover:text-gray-700 transition-colors'
                        onClick={() => setShowShareModal(true)}
                    >
                        <BiSolidShareAlt size={22} />
                    </button>
                </div>
            </div>
            {
                showShareModal && (
                    <ShareProductModal closeShareModal={closeShareModal} link={`https://restaurantproject-react.iran.liara.run?${id}`} />
                )
            }
        </div>
    )
}
