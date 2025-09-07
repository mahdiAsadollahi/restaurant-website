import React, { useState, useRef } from "react";
import Navbar from "../../Components/Navbar/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import "./Login.css";
import useEmailValidate from "../../hooks/useEmailValidate";
import usePasswordValidate from "../../hooks/usePasswordValidate";
import Swal from "sweetalert2";

export default function Login() {
  const [showPassInput, setShowPassInput] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");

  const passInput = useRef();

  const navigate = useNavigate()

  const loginFunc = () => {
    let validationEmail = useEmailValidate(userEmail);
    let validationPassword = usePasswordValidate(userPassword);

    let loginValidate = validationEmail && validationPassword;

    if (loginValidate === true) {
      fetch(`http://localhost:3000/users?email=${userEmail.toLowerCase()}&password=${userPassword}`)
        .then(res => res.json())
        .then(data => {
          if (data.length === 1) {
            localStorage.setItem("userKey", JSON.stringify(data[0]))
            navigate("/userPanel")
          } else {
            Swal.fire({
              title: "Login Failed",
              icon: "error",
              confirmButtonText: "Ok",
            });
          }
        })

      setUserEmail("");
      setUserPassword("");

      navigate("/userPanel")
    }
  };

  return (
    <div className="bodyLogin h-[100vh] md:flex md:flex-col md:items-center">
      <Navbar />
      <div className="my-2 py-3 px-5 md:w-1/2 md:bg-gray-100 md:rounded-lg">
        <img src="/25.png" alt="hamber image" />
        <div className="flex flex-col space-y-6">
          <h1 className="font-inter loginPageFormHeader text-2xl">Login</h1>
          <div className="flex flex-col space-y-1">
            <label className="font-inter font-medium text-xs">Email</label>
            <input
              className="rounded-lg focus:outline-none border-[1px] border-[#C0C0C0] py-2 px-3"
              type="text"
              placeholder="example@gmail.com"
              value={userEmail}
              onChange={(event) => setUserEmail(event.target.value)}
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

          <button
            className="font-segeo bg-[#FCC647] text-white transition-colors border-2 border-transparent hover:border-[#FCC647] hover:bg-transparent hover:text-[#FCC647] text-base py-2 px-6 rounded-lg"
            onClick={() => loginFunc()}
          >
            Login
          </button>

          <Link
            to="/signUp"
            className="font-inter text-center text-xs text-gray-400"
          >
            or signup
          </Link>
        </div>
      </div>
    </div>
  );
}
