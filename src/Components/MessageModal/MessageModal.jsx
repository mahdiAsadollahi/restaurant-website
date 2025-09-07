import React from 'react'
import './MessageModal.css'

export default function MessageModal({ messageModalTitle, messageModalTexts, replyBtnMessageModalHandler, closeBtnMessageModalHandler }) {
    return (
        <div className='messageModalParent'>
            <div className='flex flex-col space-y-8 p-5 bg-white rounded-lg'>
                <h1 className='font-black text-3xl text-center'>{messageModalTitle}</h1>
                <div className='bg-gray-200 p-3 font-normal text-base text-black'>
                    {messageModalTexts}
                </div>
                <div className='flex justify-between items-end p-3'>
                    <button
                        className='bg-blue-500 text-white text-xl font-bold px-4 py-2 w-full mx-3 rounded-lg'
                        onClick={() => replyBtnMessageModalHandler()}
                    >Reply</button>
                    <button
                        className='bg-red-700 text-white text-xl font-bold px-4 py-2 w-full mx-3 rounded-lg'
                        onClick={() => closeBtnMessageModalHandler()}
                    >Close</button>
                </div>
            </div>
        </div>
    )
}
