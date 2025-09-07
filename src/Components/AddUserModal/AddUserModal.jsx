import React from 'react'
import './AddUserModal.css'

export default function AddUserModal({ addNewUserModalFunc, addNewUserCloseModalFunc, children }) {

    const addNewUserHandler = () => {
        addNewUserModalFunc()
    }
    const closeModal = () => {
        addNewUserCloseModalFunc()
    }

    return (
        <div className='modalEditeParent'>
            <div className='bg-white rounded-lg md:w-1/2 flex flex-col p-5 space-y-3 overflow-y-auto'>
                <h1 className='font-bold font-inter text-xl text-gray-900'>Add user</h1>
                <hr />
                {children}
                <div className='flex space-x-4 justify-center items-center'>
                    <button
                        className='bg-blue-500 text-white border-[1px] font-inter border-blue-500 transition-colors hover:bg-transparent hover:text-blue-500 font-bold px-4 py-2 w-full rounded-lg'
                        onClick={() => addNewUserHandler()}
                    >Add</button>
                    <button
                        className='bg-red-600 text-white border-[1px] font-inter border-red-600 transition-colors hover:bg-transparent hover:text-red-600 font-bold px-4 py-2 w-full rounded-lg'
                        onClick={() => closeModal()}
                    >Close</button>
                </div>
            </div>
        </div>
    )
}
