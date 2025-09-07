import React, { useEffect } from 'react'
import UserPanelSidebar from '../../Components/UserPanelSidebar/UserPanelSidebar'
import { Outlet, useNavigate } from 'react-router-dom'
export default function UserPanel() {

  const navigate = useNavigate()

  useEffect(() => {
    let checkUser = localStorage.getItem("userKey")

    if (checkUser === null) {
      navigate('/login')
    }

  }, [])

  return (
    <div className="md:p-0 bg-gray-200 h-[100vh] md:flex md:justify-between overflow-x-hidden">
      <UserPanelSidebar />
      <div className="w-full md:w-4/5">
        <Outlet />
      </div>
    </div>
  )
}