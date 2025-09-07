import React, { useState, useRef } from "react";
import "./SignUp.css";
import Navbar from "../../Components/Navbar/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import useEmailValidate from "../../hooks/useEmailValidate";
import usePasswordValidate from "../../hooks/usePasswordValidate";
import Swal from "sweetalert2";

export default function SignUp() {

  const [userName, setUserName] = useState("")
  const [userPhone, setUserPhone] = useState("")
  const [showPassInput, setShowPassInput] = useState(false);
  const [showRePassInput, setShowRePassInput] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [userRePassword, setUserRePassword] = useState("");

  const passInput = useRef();
  const rePassInput = useRef();

  const navigate = useNavigate()

  const signUpFunc = () => {
    let validationEmail = useEmailValidate(userEmail);
    let validationPassword = usePasswordValidate(userPassword);
    let validationRePassword = null;

    if (userPassword === userRePassword) {
      validationRePassword = true;
    } else {
      Swal.fire({
        title: "Error!",
        text: "password and repassword is not mach",
        icon: "error",
        confirmButtonText: "Ok",
      });
    }

    let signUpValidate =
      validationEmail && validationPassword && validationRePassword;



    if (signUpValidate === true) {
      Swal.fire({
        title: "Sigup is success",
        icon: "success",
        confirmButtonText: "Ok",
      });

      let newUser = {
        username: userName,
        email: userEmail.toLowerCase(),
        password: userPassword,
        phone: userPhone,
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
          setUserEmail("");
          setUserPassword("");
          setUserRePassword("");

          navigate("/login")
        })


    }
  };

  return (
    <div className="bodySignup h-[100vh] pb-10 sm:h-fit md:h-fit md:flex md:flex-col md:items-center">
      <Navbar />
      <div className="my-5 p-5 md:w-1/2 md:bg-gray-100 md:rounded-lg">
        <img src="/25.png" alt="hamber image" />
        <div className="flex flex-col space-y-6">
          <h1 className="font-inter loginPageFormHeader text-2xl">Sign up</h1>
          <div className="flex flex-col space-y-1">
            <label className="font-inter font-medium text-xs">Name :</label>
            <input
              className="rounded-lg border-[1px] focus:outline-none border-[#C0C0C0] py-2 px-3"
              type="text"
              placeholder="your name ..."
              value={userName}
              onChange={(event) => setUserName(event.target.value)}
            />
          </div>
          <div className="flex flex-col space-y-1">
            <label className="font-inter font-medium text-xs">Email</label>
            <input
              className="rounded-lg border-[1px] focus:outline-none border-[#C0C0C0] py-2 px-3"
              type="email"
              placeholder="example@gmail.com"
              value={userEmail}
              onChange={(event) => setUserEmail(event.target.value)}
            />
          </div>
          <div className="flex flex-col space-y-1">
            <label className="font-inter font-medium text-xs">Phone :</label>
            <input
              className="rounded-lg border-[1px] focus:outline-none border-[#C0C0C0] py-2 px-3"
              type="text"
              placeholder="your phone number ..."
              value={userPhone}
              onChange={(event) => setUserPhone(event.target.value)}
            />
          </div>
          <div className="flex flex-col space-y-1">
            <label className="font-inter font-medium text-xs">
              Create a password
            </label>
            <div className="bg-white rounded-lg border-[1px] border-[#C0C0C0] py-2 px-3 flex justify-between items-center">
              <input
                ref={passInput}
                className="bg-transparent w-full focus:outline-none"
                type="password"
                placeholder="must be 8 characters"
                value={userPassword}
                onChange={(event) => setUserPassword(event.target.value)}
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
          <div className="flex flex-col space-y-1">
            <label className="font-inter font-medium text-xs">
              Confrim a password
            </label>
            <div className="bg-white rounded-lg border-[1px] border-[#C0C0C0] py-2 px-3 flex justify-between items-center">
              <input
                ref={rePassInput}
                className="bg-transparent w-full focus:outline-none"
                type="password"
                placeholder="repeat password"
                value={userRePassword}
                onChange={(event) => setUserRePassword(event.target.value)}
              />
              {showRePassInput ? (
                <AiFillEye
                  className="text-gray-500 cursor-pointer"
                  onClick={() => {
                    setShowRePassInput(false);
                    rePassInput.current.type = "password";
                  }}
                />
              ) : (
                <AiFillEyeInvisible
                  className="text-gray-500 cursor-pointer"
                  onClick={() => {
                    setShowRePassInput(true);
                    rePassInput.current.type = "text";
                  }}
                />
              )}
            </div>
          </div>

          <button
            className="font-segeo bg-[#FCC647] text-white transition-colors border-2 border-transparent hover:border-[#FCC647] hover:bg-transparent hover:text-[#FCC647] text-base py-2 px-6 rounded-lg"
            onClick={() => signUpFunc()}
          >
            Sign Up
          </button>

          <Link
            to="/login"
            className="font-inter text-center text-xs text-gray-400"
          >
            or login
          </Link>
        </div>
      </div>
    </div>
  );
}
