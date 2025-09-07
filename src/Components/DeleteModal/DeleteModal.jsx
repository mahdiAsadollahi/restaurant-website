import React from 'react'
import "./DeleteModal.css"

export default function DeleteModal({ deleteModalMessage, deleteModalNoBtnHandler, deleteModalYesBtnHandler }) {

    const yesFuncDeleteModal = () => {
        deleteModalYesBtnHandler()
    }

    const noFuncDeleteModal = () => {
        deleteModalNoBtnHandler()
    }

    return (
        <div className='modalDeleteParent'>
            <div className='flex flex-col space-y-8 p-5 bg-white rounded-lg'>
                <h1 className='font-black font-inter text-gray-900 text-3xl text-center'>{deleteModalMessage}</h1>
                <div className='flex justify-between items-end p-3'>
                    <button
                        className='bg-blue-500 font-inter transition-colors border-[1px] border-blue-500 hover:bg-transparent hover:text-blue-500 text-white text-xl font-bold px-4 py-2 w-full mx-3 rounded-lg'
                        onClick={() => yesFuncDeleteModal()}
                    >Yes</button>
                    <button
                        className='bg-red-700 font-inter transition-colors border-[1px] border-red-700 hover:bg-transparent hover:text-red-700 text-white text-xl font-bold px-4 py-2 w-full mx-3 rounded-lg'
                        onClick={() => noFuncDeleteModal()}
                    >No</button>
                </div>
            </div>
        </div>
    )
}
