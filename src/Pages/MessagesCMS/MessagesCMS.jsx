import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import Swal from 'sweetalert2'
import DeleteModal from '../../Components/DeleteModal/DeleteModal'
import MessageModal from '../../Components/MessageModal/MessageModal'
import { BiSearchAlt2, BiShow, BiSolidTrash } from 'react-icons/bi'
import { HiOutlineDocumentText } from 'react-icons/hi'

export default function MessagesCMS() {

  const [messages, setMessages] = useState([])
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showMessageModal, setShowMessageModal] = useState(false)
  const [ticketSelected, setTicketSelected] = useState({})
  const [searchValue, setSearchValue] = useState('')
  const [copyMessagesArray, setCopyMessagesArray] = useState([])
  const [ticketDeleteId, setTicketDeleteId] = useState('')
  const [componentNeedUpdate, setComponentNeedUpdate] = useState(false)


  const replyBtnMessageModalHandler = () => {
    setShowMessageModal(false)
  }
  const closeBtnMessageModalHandler = () => {
    setShowMessageModal(false)
  }

  const deleteModalNoBtnHandler = () => {
    setShowDeleteModal(false)
  }
  const deleteModalYesBtnHandler = () => {
    fetch(`http://localhost:3000/tickets/${ticketDeleteId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json'
      }
    }).then(res => res.json())
      .then(data => {
        Swal.fire({
          icon: 'success',
          title: 'Delete ticket success',
          confirmButtonText: 'OK'
        })
      })
    setComponentNeedUpdate(true)
    setShowDeleteModal(false)
  }


  const searchInMessagesFunc = () => {
    let newArray = messages.filter(item => item.title.toLowerCase().includes(searchValue.toLowerCase()))
    setMessages(newArray)
  }

  useEffect(() => {
    setComponentNeedUpdate(true)
  }, [])

  useEffect(() => {
    fetch('http://localhost:3000/tickets')
      .then(res => res.json())
      .then(data => setMessages(data))
    setComponentNeedUpdate(false)
  }, [componentNeedUpdate])



  return (
    <div>
      <div className='p-3 md:p-5 space-y-5'>

        <div>
          <h1 className='text-xl font-bold font-inter text-blue-500 my-2 pl-3'>Messages</h1>
          <span className='bg-white w-full p-2 space-x-2 rounded-lg flex items-center text-gray-600'>
            <BiSearchAlt2 />
            <input
              onFocus={() => setCopyMessagesArray(messages)}
              onBlur={() => setMessages(copyMessagesArray)}
              onChange={(event) => {
                setSearchValue(event.target.value)
                searchInMessagesFunc()
              }}
              value={searchValue}
              type="text" placeholder='search title messages ...' className='font-inter focus:outline-none' />
          </span>
        </div>

        <div className='bg-white rounded-md w-full'>

          <div className='p-3'>
            <h3 className='font-inter text-gray-600'>List of messages</h3>
            <p className='font-inter text-gray-400 text-xs'>Lorem ipsum  lorem oujuhn</p>
          </div>

          <hr />

          <div className='p-5 space-y-9'>
            {
              messages.map(item => (
                <span className='flex justify-between items-center border-b-2 border-gray-200 pb-2 mt-3'>
                  <div className='bg-gray-200 text-lg p-2 text-blue-500 rounded-lg w-fit'>
                    <HiOutlineDocumentText />
                  </div>
                  <div>
                    <h5 className='font-inter text-gray-600 text-xs text-ellipsis whitespace-nowrap overflow-hidden w-4/5'>{item.title}</h5>
                    <p className='font-inter text-gray-400 text-[.5rem]'>{item.date}</p>
                  </div>
                  <p className='text-xs w-1/4 text-gray-400 text-ellipsis whitespace-nowrap overflow-hidden'>{item.message}</p>
                  <div className='flex space-x-2'>
                    <button
                      className='border-[1px] border-gray-200 text-blue-500 p-2 text-lg transition-colors cursor-pointer hover:border-blue-500'
                      onClick={() => {
                        setTicketSelected(item)
                        setShowMessageModal(true)
                      }}
                    ><BiShow /></button>
                    <button
                      className='border-[1px] border-gray-200 text-blue-500 p-2 text-lg transition-colors cursor-pointer hover:border-blue-500'
                      onClick={() => {
                        setShowDeleteModal(true)
                        setTicketDeleteId(item.id)
                      }
                      }
                    ><BiSolidTrash /></button>
                  </div>
                </span>
              ))
            }


          </div>

        </div>
      </div>
      {
        showMessageModal && (
          <MessageModal messageModalTitle={ticketSelected.title} messageModalTexts={ticketSelected.message} replyBtnMessageModalHandler={replyBtnMessageModalHandler} closeBtnMessageModalHandler={closeBtnMessageModalHandler} />
        )
      }
      {
        showDeleteModal && (
          <DeleteModal deleteModalMessage="Are you sure you want to delete this message?" deleteModalNoBtnHandler={deleteModalNoBtnHandler} deleteModalYesBtnHandler={deleteModalYesBtnHandler} />
        )
      }
    </div>
  )
}
