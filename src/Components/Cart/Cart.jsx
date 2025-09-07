import React from "react";
import { AiOutlineShoppingCart } from "react-icons/ai";
import "./Cart.css";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Cart() {

  const [showCartComponent, setShowCartComponent] = useState(false)

  document.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      setShowCartComponent(true)
    } else {
      setShowCartComponent(false)
    }
  })


  return (
    <Link to="/userPanel/cart">
      <div className={`cartIconBox ${showCartComponent ? 'flex' : 'hidden'} ml-[80vw] sm:ml-[90vw] bg-purple-500 text-white text-3xl p-4 w-fit rounded-full border-2 border-gray-600 items-center justify-center transition-colors hover:bg-purple-300 hover:text-gray-700`}>
        <AiOutlineShoppingCart />
      </div>
    </Link>
  );
}
