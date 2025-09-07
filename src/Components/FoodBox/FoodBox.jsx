import React, { useState } from 'react'
import './FoodBox.css'
import FoodCart from '../FoodCart/FoodCart'
import { useEffect } from 'react'

export default function FoodBox() {

    const [products, setProducts] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [paginatedTodos, setPaginatedTodos] = useState([])

    let pageSize = 6
    let pagesNumber;

    useEffect(() => {
        fetch("http://localhost:3000/products")
            .then(res => res.json())
            .then(data => {
                setProducts(data)
                let endIndex = pageSize * currentPage;
                let startIndex = endIndex - pageSize;
                let allShownTodos = data.slice(startIndex, endIndex);
                setPaginatedTodos(allShownTodos);
            })
    }, [])

    const pageCount = Math.ceil(products.length / pageSize)
    pagesNumber = Array.from(Array(pageCount).keys())

    useEffect(() => {
        let endIndex = pageSize * currentPage;
        let startIndex = endIndex - pageSize;
        let allShownTodos = products.slice(startIndex, endIndex);
        setPaginatedTodos(allShownTodos);
    }, [currentPage])

    const changePaginate = (newPage) => {
        setCurrentPage(newPage);
    };

    return (
        <div className='mt-12 w-full flex flex-col items-center justify-center md:my-12'>
            <div className='flex flex-col items-center justify-center'>
                <h1 className='text-[#3C3C3C] font-segeo text-4xl appOptionSectionHeader'>Our Delicious Dish</h1>
                <p className='font-inter text-[#667085] text-sm appOptionSectionPara mt-2'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                    <br /> Lorem Ipsum has been the industry</p>
            </div>

            <div className='md:flex md:flex-row md:items-stretch md:justify-center md:flex-wrap my-10'>
                {
                    paginatedTodos.map(product => (
                        <FoodCart key={product.id} foodObj={product} id={product.id} imageAddress={product.image} star={product.star} name={product.name} desc={product.description} price={product.price} />
                    ))
                }
            </div>



            <div className='flex'>
                {
                    pagesNumber.map((item) => (
                        <span
                            key={item}
                            className={`${item + 1 === currentPage ? 'activePagination' : ''} border-[1px] border-[#EAECED] px-3 py-1 mx-2 font-inter pagination-text rounded-full flex items-center justify-center cursor-pointer transition-colors hover:border-[#FEB918]`}
                            onClick={() => changePaginate(item + 1)}
                        >{item + 1}</span>
                    ))
                }
            </div>


        </div>
    )
}