import React, { useState, useRef } from "react";
import Navbar from "../../Components/Navbar/Navbar";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import "./panelAdminLogin.css";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import useEmailValidate from '../../hooks/useEmailValidate'
import usePasswordValidate from '../../hooks/usePasswordValidate'

export default function panelAdminLogin() {
  const [showPassInput, setShowPassInput] = useState(false);
  const [adminEmail, setAdminEmail] = useState("mahdiasadollahi04@gmail.com")
  const [adminPass, setAdminPass] = useState("Mah@I04")
  const [adminEmailInput, setAdminEmailInput] = useState("")
  const [adminPassInput, setAdminPassInput] = useState("")
  const passInput = useRef();
  const navigate = useNavigate()

  const adminInfoSubmit = () => {

    let validateAdminEmail = useEmailValidate(adminEmailInput)
    let validateAdminPass = usePasswordValidate(adminPassInput)


    if (validateAdminEmail && validateAdminPass) {
      fetch(`http://localhost:3000/admins?email=${adminEmailInput.toLowerCase()}&password=${adminPassInput}`)
        .then(res => res.json())
        .then(data => {
          if (data.length === 1) {
            localStorage.removeItem('adminKey')
            localStorage.removeItem('userKey')
            localStorage.setItem("adminKey", JSON.stringify(data[0]))
            navigate("/cms")
          } else {
            Swal.fire({
              title: "Login Failed",
              icon: "error",
              confirmButtonText: "Ok",
            });
          }
        })
    }
  }

  return (
    <div className="bg-[#000] hpanelAdminLoginBody md:flex md:flex-col md:items-center">
      <Navbar />
      <div className="m-5 p-5 md:w-1/2  bg-gray-100 rounded-lg">
        <div className="flex flex-col space-y-6">
          <h1 className="font-inter loginPageFormHeader text-2xl">
            Hello Admin :)
          </h1>
          <div className="flex flex-col space-y-1">
            <label className="font-inter font-medium text-xs">Email</label>
            <input
              className="rounded-lg focus:outline-none border-[1px] border-[#C0C0C0] py-2 px-3"
              type="text"
              placeholder="example@gmail.com"
              onKeyUp={(event) => setAdminEmailInput(event.target.value)}
            />
          </div>
          <div className="flex flex-col space-y-1">
            <label className="font-inter font-medium text-xs">password</label>
            <div className="bg-white rounded-lg border-[1px] border-[#C0C0C0] py-2 px-3 flex justify-between items-center">
              <input
                ref={passInput}
                className="bg-transparent w-full focus:outline-none"
                type="password"
                placeholder="must be 8 characters"
                onKeyUp={(event) => setAdminPassInput(event.target.value)}
              />
              {showPassInput ? (
                <AiFillEye
                  className="text-gray-500 cursor-pointer"
                  onClick={() => {
                    setShowPassInput(false);
                    passInput.current.type = "password";
                  }}
                />
              ) : (
                <AiFillEyeInvisible
                  className="text-gray-500 cursor-pointer"
                  onClick={() => {
                    setShowPassInput(true);
                    passInput.current.type = "text";
                  }}
                />
              )}
            </div>
          </div>

          <button
            className="font-segeo bg-[#FCC647] text-white transition-colors border-2 border-transparent hover:border-[#FCC647] hover:bg-transparent hover:text-[#FCC647] text-base py-2 px-6 rounded-lg"
            onClick={() => adminInfoSubmit()}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}
