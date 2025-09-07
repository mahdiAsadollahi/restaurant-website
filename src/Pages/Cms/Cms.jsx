import React, { useEffect, useRef } from "react";
import "./Cms.css";
import { Outlet, useNavigate } from "react-router-dom";
import CmsSidebar from "../../Components/cmsSideBar/CmsSidebar";


export default function Cms() {

  const navigate = useNavigate()

  useEffect(() => {
    let checkAdmin = localStorage.getItem("adminKey")

    if (checkAdmin === null) {
      navigate('/login')
    }
  }, [])

  return (
    <div className="md:p-0 bg-gray-200 h-[100vh] md:flex md:justify-between overflow-x-hidden">
      <CmsSidebar />
      <div className="w-full md:w-4/5">
        <Outlet />
      </div>
    </div>
  );
}