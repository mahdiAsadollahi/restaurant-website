import React from 'react'
import { FcComments } from 'react-icons/fc'
import { BsCartPlus, BsFillReplyAllFill } from 'react-icons/bs'
import { ImCancelCircle } from 'react-icons/im'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import { BsFillCartPlusFill, BsFillCartCheckFill, BsArrowReturnLeft } from 'react-icons/bs'
import { useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import CommentBox from '../../Components/CoomentBox/CommentBox'
import Footer from '../../Components/Footer/Footer'

export default function ProductInfo() {

    const [product, setProduct] = useState({})
    const [commentProduct, setCommentProduct] = useState([])

    const navigate = useNavigate()

    const addProductInCArtFunc = (userCart) => {
        userCart = JSON.parse(userCart)
        let findProductInCart = userCart.findIndex(item => item[0].id === product.id)

        if (findProductInCart === -1) {
            let productArrayForAddCart = [product, 1]
            userCart.push(productArrayForAddCart)
        } else {
            userCart[findProductInCart][1] += 1
        }
        userCart = JSON.stringify(userCart)
        localStorage.setItem('userCart', userCart)
    }

    useEffect(() => {
        window.scroll(0, 0)

        let productId = location.search.split("?")[1]

        fetch(`http://localhost:3000/products/${productId}`)
            .then(res => res.json())
            .then(data => {
                setProduct(data)
                setCommentProduct(data.comments)

            })
    }, [])

    return (
        <>
            {
                !product ? "Loading ..." : (
                    <div>
                        <ToastContainer />
                        <Navbar />
                        <div className='flex flex-col bg-gray-100 m-5 rounded-lg'>
                            <div className='flex flex-col md:flex-row justify-around py-8 sahdow-lg shadow-black items-center'>
                                <button
                                    className='self-end md:self-start bg-red-600 border-[1px] border-red-600 text-white rounded-full hover:text-red-600 hover:bg-transparent font-bold px-2 py-2 mx-2 transition-colors'
                                    onClick={() => navigate('/')}
                                >
                                    <BsArrowReturnLeft />
                                </button>
                                <div className='flex flex-col items-center justify-between mx-2 w-full md:w-1/2'>
                                    <img src={product.image} alt="product image" className='w-2/3' />
                                </div>
                                <div className='flex flex-col justify-center items-center md:items-start w-full md:w-1/2 space-y-2'>
                                    <h1 className='text-gray-800 font-inter font-bold text-2xl'>{product.name}</h1>
                                    <p className='font-inter font-bold text-sm text-gray-500'>price : {product.price}</p>
                                    <h1 className='text-gray-800 font-inter font-bold text-2xl'>Product Description:</h1>
                                    <p className='font-inter text-center md:text-left text-sm'>{product.description}</p>
                                    <button
                                        className='bg-blue-500 flex items-center justify-center px-2 text-white font-bold w-1/2 py-2 rounded-lg font-inter transition-colors hover:bg-transparent hover:text-green-700'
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
                                        add to cart
                                        <BsFillCartPlusFill className="mx-2" />
                                    </button>
                                </div>

                            </div>

                            <div>
                                <section class="py-8 lg:py-16 antialiased">
                                    <div class="max-w-2xl mx-auto px-4">
                                        <div class="flex justify-between items-center mb-6">
                                            <h2 class="text-lg lg:text-2xl font-bold text-gray-900">Discussion ({commentProduct.length})</h2>
                                        </div>
                                        <form class="mb-6">
                                            <div class="py-2 px-4 mb-4 bg-white rounded-lg rounded-t-lg border border-gray-200">
                                                <label for="comment" class="sr-only">Your comment</label>
                                                <textarea id="comment" rows="6"
                                                    class="px-0 w-full text-sm border-0 focus:ring-0 focus:outline-none dark:placeholder-gray-400 "
                                                    placeholder="Write a comment..." required></textarea>
                                            </div>
                                            <button type="submit"
                                                class="inline-flex border-2 transition-colors border-gray-900 hover:text-white hover:bg-gray-900 items-center py-2.5 px-4 text-xs font-medium text-center text-gray-900 bg-primary-700 rounded-lg focus:ring-4 focus:ring-primary-200 hover:bg-primary-800">
                                                Post comment
                                            </button>
                                        </form>

                                        <div className='flex flex-col space-y-3'>
                                            {
                                                commentProduct.map(item => (
                                                    <CommentBox name={item.userName} desc={item.comment} />
                                                ))
                                            }
                                        </div>


                                    </div>
                                </section>
                            </div>
                        </div>
                    </div >
                )
            }

            <Footer />
        </>
    )
}