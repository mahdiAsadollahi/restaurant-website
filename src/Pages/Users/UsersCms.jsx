import React, { useEffect } from 'react'
import { useState } from 'react'
import DeleteModal from '../../Components/DeleteModal/DeleteModal'
import EditModal from '../../Components/EditModal/EditModal'
import Swal from "sweetalert2";
import { BiSearchAlt2 } from 'react-icons/bi'
import { BiTrash } from 'react-icons/bi'
import { RiEditCircleLine } from 'react-icons/ri'
import AddUserModal from '../../Components/AddUserModal/AddUserModal'

export default function Users() {

  const [users, setUsers] = useState([])
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showAddUserModal, setShowAddUserModal] = useState(false)
  const [userSelected, setUserSelected] = useState(null)
  const [newUserName, setNewUserName] = useState("")
  const [newUserEmail, setNewUserEmail] = useState("")
  const [newUserPhone, setNewUserPhone] = useState("")
  const [newUserPass, setNewUserPass] = useState("")
  const [componentNeedChange, setComponentNeedChange] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [copyUsersArray, setCopyUsersArray] = useState([])

  const [editModalUserName, setEditModalUserName] = useState("")
  const [editModalUserEmail, setEditModalUserEmail] = useState("")
  const [editModalUserPhone, setEditModalUserPhone] = useState("")
  const [editModalUserPass, setEditModalUserPass] = useState("")



  useEffect(() => {
    setComponentNeedChange(true)
  }, [])

  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data)
        setComponentNeedChange(false)
      })
  }, [componentNeedChange])

  const editModalEditBtnHandler = () => {

    const editUserNewInfo = {
      username: editModalUserName,
      email: editModalUserEmail,
      phone: editModalUserPhone,
      password: editModalUserPass,
      cart: userSelected.cart,
      messages: userSelected.messages
    }

    fetch(`http://localhost:3000/users/${userSelected.id}`, {
      method: "PUT",
      headers: {
        'Content-Type': 'application/json'
      }, body: JSON.stringify(editUserNewInfo)
    })
      .then(res => res.json())
      .then(data => {
        setShowEditModal(false)
        Swal.fire({
          title: "edit user success",
          icon: "success",
          confirmButtonText: "Ok"
        });
        setEditModalUserName("")
        setEditModalUserEmail("")
        setEditModalUserPhone("")
        setEditModalUserPass("")
        setComponentNeedChange(true)
      })
  }
  const editModalCloseBtnHandelre = () => {
    setShowEditModal(false)
  }


  const deleteModalNoBtnHandler = () => {
    setShowDeleteModal(false)
  }
  const deleteModalYesBtnHandler = () => {

    fetch(`http://localhost:3000/users/${userSelected.id}`, {
      method: "DELETE"
    }).then(res => res.json())
      .then(data => {
        setShowDeleteModal(false)
        Swal.fire({
          title: "remove user success",
          icon: "success",
          confirmButtonText: "Ok"
        });
        setComponentNeedChange(true)
      })
  }

  const addNewUserModalFunc = () => {
    const newUser = {
      username: newUserName,
      email: newUserEmail.toLowerCase(),
      phone: newUserPhone,
      password: newUserPass,
      cart: [],
      messages: []
    }

    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"

      },
      body: JSON.stringify(newUser)
    }).then(res => res.json())
      .then(data => {

        Swal.fire({
          title: "add user success",
          icon: "success",
          confirmButtonText: "Ok"
        });
        setNewUserName("")
        setNewUserEmail("")
        setNewUserPhone("")
        setNewUserPass("")
        setShowAddUserModal(false)
        setComponentNeedChange(true)
      })
  }
  const addNewUserCloseModalFunc = () => {
    setShowAddUserModal(false)
  }

  const searchInUsersFunc = () => {
    let newArray = users.filter(item => item.email.toLowerCase().includes(searchValue.toLowerCase()))
    setUsers(newArray)
  }

  return (
    <div>
      <div className='p-3 md:p-5 space-y-5'>

        <div>
          <h1 className='text-xl font-bold font-inter text-blue-500 my-2 pl-3'>Users</h1>
          <span className='flex items-center space-x-2 justify-between'>
            <span className='bg-white w-3/6 md:w-4/6 p-2 space-x-2 rounded-lg flex items-center text-gray-600'>
              <BiSearchAlt2 />
              <input
                onFocus={() => setCopyUsersArray(users)}
                onBlur={() => setUsers(copyUsersArray)}
                onChange={(event) => {
                  setSearchValue(event.target.value)
                  searchInUsersFunc()
                }}
                value={searchValue}
                type="text" placeholder='search user email ...' className='font-inter w-full focus:outline-none' />
            </span>
            <button
              className='bg-blue-500 text-white w-3/6 md:w-2/6 font-inter md:font-bold rounded-lg px-2 py-1 sm:px-3 border-2 border-blue-500 transition-colors hover:bg-transparent hover:text-blue-500'
              onClick={() => setShowAddUserModal(true)}
            >
              Add user +
            </button>
          </span>
        </div>

        <div className='bg-white rounded-md w-full'>
          <div className='p-3'>
            <h3 className='font-inter text-gray-600'>List of users</h3>
            <p className='font-inter text-gray-400 text-xs'>Lorem ipsum  lorem oujuhn</p>
          </div>

          <hr />

          <div className='overflow-x-auto'>
            <table class="table-auto w-full">
              <thead class="text-xs font-semibold uppercase text-gray-400 bg-gray-50">
                <tr>
                  <th class="p-2 whitespace-nowrap">
                    <div class="font-semibold text-left">id</div>
                  </th>
                  <th class="p-2 whitespace-nowrap">
                    <div class="font-semibold text-left">name</div>
                  </th>
                  <th class="p-2 whitespace-nowrap">
                    <div class="font-semibold text-left">email</div>
                  </th>
                  <th class="p-2 whitespace-nowrap">
                    <div class="font-semibold text-center">phone</div>
                  </th>
                  <th class="p-2 whitespace-nowrap">
                    <div class="font-semibold text-center">actions</div>
                  </th>
                </tr>
              </thead>
              <tbody class="text-sm divide-y divide-gray-100">
                {
                  users.map(user => (
                    <tr>
                      <td class="p-2 whitespace-nowrap">
                        <div class="text-left">{user.id}</div>
                      </td>
                      <td class="p-2 whitespace-nowrap">
                        <div class="text-left">{user.username}</div>
                      </td>
                      <td class="p-2 whitespace-nowrap">
                        <div class="text-left font-medium text-green-500">{user.email}</div>
                      </td>
                      <td class="p-2 whitespace-nowrap">
                        <div class="text-center">{user.phone}</div>
                      </td>
                      <td class="p-2 whitespace-nowrap text-lg text-center space-x-4">
                        <button
                          className='text-gray-400 text-xl transition-colors hover:text-gray-800'
                          onClick={() => {
                            setUserSelected(user)
                            setEditModalUserName(user.username)
                            setEditModalUserEmail(user.email)
                            setEditModalUserPhone(user.phone)
                            setEditModalUserPass(user.password)
                            setShowEditModal(true)
                          }}
                        >
                          <RiEditCircleLine />
                        </button>
                        <button
                          className='text-gray-400 text-xl transition-colors hover:text-gray-800'
                          onClick={() => {
                            setUserSelected(user)
                            setShowDeleteModal(true)
                          }}
                        >
                          <BiTrash />
                        </button>
                      </td>
                    </tr>
                  ))
                }
              </tbody>
            </table>
          </div>


        </div>

      </div>
      {showEditModal && (
        <EditModal editModalMessage={`do you want edit ${userSelected.username} account info ?`} editModalEditBtnHandler={editModalEditBtnHandler} editModalCloseBtnHandelre={editModalCloseBtnHandelre}>
          <div className='flex flex-col w-full'>
            <label>name :</label>
            <input className='bg-gray-100 rounded-lg py-2 px-2' type="text" placeholder='enter new name ...' value={editModalUserName} onChange={(event) => setEditModalUserName(event.target.value)} />
          </div>
          <div className='flex flex-col w-full'>
            <label>email :</label>
            <input className='bg-gray-100 rounded-lg py-2 px-2' type="text" placeholder='enter new email ...' value={editModalUserEmail} onChange={(event) => setEditModalUserEmail(event.target.value)} />
          </div>
          <div className='flex flex-col w-full'>
            <label>phone :</label>
            <input className='bg-gray-100 rounded-lg py-2 px-2' type="text" placeholder='enter new phone ...' value={editModalUserPhone} onChange={(event) => setEditModalUserPhone(event.target.value)} />
          </div>
          <div className='flex flex-col w-full'>
            <label>password :</label>
            <input className='bg-gray-100 rounded-lg py-2 px-2' type="text" placeholder='enter new password ...' value={editModalUserPass} onChange={(event) => setEditModalUserPass(event.target.value)} />
          </div>
        </EditModal>
      )}
      {
        showDeleteModal && (
          <DeleteModal deleteModalMessage="do you want delete this user ?"
            deleteModalNoBtnHandler={deleteModalNoBtnHandler}
            deleteModalYesBtnHandler={deleteModalYesBtnHandler} />
        )
      }
      {
        showAddUserModal && (
          <AddUserModal addNewUserModalFunc={addNewUserModalFunc} addNewUserCloseModalFunc={addNewUserCloseModalFunc}>
            <div className='flex flex-col'>
              <label className='font-inter text-gray-900'>username :</label>
              <input type="text"
                value={newUserName}
                onChange={(event) => {
                  setNewUserName(event.target.value)
                }}
                placeholder='enter user name ...' className='bg-gray-200 font-inter py-2 px-3 rounded-lg' />
            </div>
            <div className='flex flex-col'>
              <label className='font-inter text-gray-900'>email:</label>
              <input type="text"
                value={newUserEmail}
                onChange={(event) => {
                  setNewUserEmail(event.target.value)
                }}
                placeholder='enter user email ...' className='bg-gray-200 font-inter py-2 px-3 rounded-lg' />
            </div>
            <div className='flex flex-col'>
              <label className='font-inter text-gray-900'>password :</label>
              <input type="text"
                value={newUserPass}
                onChange={(event) => {
                  setNewUserPass(event.target.value)
                }}
                placeholder='enter user password ...' className='bg-gray-200 font-inter py-2 px-3 rounded-lg' />
            </div>
            <div className='flex flex-col'>
              <label className='font-inter text-gray-900'>phone :</label>
              <input type="text"
                value={newUserPhone}
                onChange={(event) => {
                  setNewUserPhone(event.target.value)
                }}
                placeholder='enter user phone ...' className='bg-gray-200 font-inter py-2 px-3 rounded-lg' />
            </div>

          </AddUserModal>
        )
      }
    </div>
  )
}
