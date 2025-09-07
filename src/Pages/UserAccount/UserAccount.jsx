import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import DeleteModal from '../../Components/DeleteModal/DeleteModal'
import EditModal from '../../Components/EditModal/EditModal'
import { BsPersonCircle } from 'react-icons/bs'
import { AiFillEdit } from 'react-icons/ai'
import { AiOutlineMail } from 'react-icons/ai'
import { AiOutlinePhone } from 'react-icons/ai'
import { RiLockPasswordLine } from 'react-icons/ri'
import { BsTrash3 } from 'react-icons/bs'
import UserInfoBox from '../../Components/UserInfoBox/UserInfoBox'

export default function UserAccount() {

  const [userInfo, setUserInfo] = useState({})
  const [componentNeedUpdate, setComponentNeedUpdate] = useState(false)
  const [showEditModal, setShowEditMonal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [editModalValue, setEditModalValue] = useState('')

  let navigate = useNavigate()



  useEffect(() => {
    let getUser = JSON.parse(localStorage.getItem('userKey'))
    setUserInfo(getUser)
    setComponentNeedUpdate(false)
  }, [componentNeedUpdate])


  const editModalEditBtnHandler = () => {

    let objForUpdate = {
      username: editModalValue,
      email: userInfo.email,
      password: userInfo.password,
      phone: userInfo.phone,
      cart: userInfo.cart,
      messages: userInfo.messages
    }

    fetch(`http://localhost:3000/users/${userInfo.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(objForUpdate)
    }).then(res => res.json())
      .then(data => {
        setShowEditMonal(false)
        setComponentNeedUpdate(true)
        setEditModalValue("")


        localStorage.setItem('userKey', JSON.stringify(data))

        Swal.fire({
          title: 'edit success',
          icon: "success",
          confirmButtonText: "Ok",
        })
      })
  }
  const editModalCloseBtnHandelre = () => {
    setShowEditMonal(false)
  }


  const deleteModalNoBtnHandler = () => {
    setShowDeleteModal(false)
  }
  const deleteModalYesBtnHandler = () => {

    fetch(`http://localhost:3000/users/${userInfo.id}`, {
      method: "DELETE"
    })
      .then(res => res.json())
      .then(data => {
        Swal.fire({
          title: "your account is deleted",
          icon: "success",
          confirmButtonText: "Ok",
        });
        localStorage.removeItem('userKey')
        setShowDeleteModal(false)
        navigate('/login')
      })
  }

  return (
    <div>
      <div className='p-3 md:p-5 space-y-5'>


        <div className='flex flex-col space-y-5'>
          <span className='flex flex-col sm:flex-row space-y-3 items-center justify-between px-5 py-2'>
            <div className='flex items-center space-x-4'>
              <BsPersonCircle className='text-9xl bg-blue-400 text-gray-900 rounded-full' />
              <h1 className='font-inter font-bold text-3xl text-gray-900'>{userInfo.username}</h1>
            </div>
            <button
              className='flex w-full sm:w-fit items-center justify-center text-sm font-bold text-white bg-blue-500 border-[1px] border-blue-500 p-2 rounded-lg transition-colors hover:bg-transparent hover:text-blue-500'
              onClick={() => setShowEditMonal(true)}
            >
              edit name
              <AiFillEdit className='mx-2' />
            </button>
          </span>

          <div className='p-3 rounded-lg border-2 space-y-4 border-gray-500'>

            <UserInfoBox icon={<BsPersonCircle className='mx-2' />} title="username" name={userInfo.username} />
            <UserInfoBox icon={<AiOutlineMail className='mx-2' />} title="email" name={userInfo.email} />
            <UserInfoBox icon={<AiOutlinePhone className='mx-2' />} title="phone" name={userInfo.phone} />
            <UserInfoBox icon={<RiLockPasswordLine className='mx-2' />} title="password" name="********" />

          </div>

          <button
            className='bg-red-600 flex items-center justify-center text-white font-bold text-center py-3 rounded-lg text-lg border-[1px] border-red-600 transition-colors hover:bg-transparent hover:text-red-600'
            onClick={() => setShowDeleteModal(true)}
          >
            Delete account
            <BsTrash3 className="mx-2" />
          </button>
        </div>


      </div>
      {
        showEditModal && (
          <EditModal editModalMessage="Enter new name ..." editModalEditBtnHandler={editModalEditBtnHandler} editModalCloseBtnHandelre={editModalCloseBtnHandelre}>
            <input type="text" className='w-full px-3 py-2 bg-gray-200 rounded-lg font-inter text-gray-800' placeholder='please enter new name ...' value={editModalValue} onChange={(event) => setEditModalValue(event.target.value)} />
          </EditModal>
        )
      }
      {
        showDeleteModal && (
          <DeleteModal deleteModalMessage="do you want delete your account ?" deleteModalNoBtnHandler={deleteModalNoBtnHandler} deleteModalYesBtnHandler={deleteModalYesBtnHandler} />
        )
      }
    </div>
  )
}
