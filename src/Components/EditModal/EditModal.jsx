import React from 'react'
import "./EditModal.css"

export default function EditModal({ editModalMessage, editModalEditBtnHandler, editModalCloseBtnHandelre, children }) {

    const editFunEditModal = () => {
        editModalEditBtnHandler()
    }

    const closeFuncEditModal = () => {
        editModalCloseBtnHandelre()
    }

    return (
        <div className='modalEditeParent'>
            <div className='flex m-3 w-full sm:w-1/2 flex-col items-center justify-center bg-white p-5 space-y-8 rounded-lg overflow-y-auto'>
                <h1 className='text-center text-gray-900 font-inter font-black text-2xl'>{editModalMessage}</h1>
                {children}
                <div className='flex justify-between w-full items-end p-3'>
                    <button
                        className='bg-blue-500 font-inter border-[1px] border-blue-500 transition-colors hover:bg-transparent hover:text-blue-500 text-white text-xl font-bold px-4 py-2 w-full mx-3 rounded-lg'
                        onClick={() => editFunEditModal()}
                    >Edit</button>
                    <button
                        className='bg-red-700 font-inter border-[1px] border-red-700 transition-colors hover:bg-transparent hover:text-red-700 text-white text-xl font-bold px-4 py-2 w-full mx-3 rounded-lg'
                        onClick={() => closeFuncEditModal()}
                    >Close</button>
                </div>
            </div>
        </div>
    )
}
