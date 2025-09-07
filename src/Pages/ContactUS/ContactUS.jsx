import React, { useState } from "react";
import Navbar from "../../Components/Navbar/Navbar";
import "./ContactUS.css";
import useEmailValidate from "../../hooks/useEmailValidate";
import Swal from "sweetalert2";
import moment from "moment";

export default function ContactUS() {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userMessage, setUserMessage] = useState("");
  const [titleMessage, setTitleMessage] = useState("")

  const submitMessageFunc = () => {
    const emailValidate = useEmailValidate(userEmail);

    const today = moment().format('MMMM DD, YYYY')

    if (emailValidate === true) {
      const newTicket = {
        username: userName,
        userEmail: userEmail,
        title: titleMessage,
        message: userMessage,
        date: today
      }

      fetch("http://localhost:3000/tickets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newTicket)
      }).then(res => res.json())
        .then(data => {

          Swal.fire({
            title: "send message success :)",
            icon: "success",
            confirmButtonText: "Ok",
          });
          setUserName("")
          setUserEmail("")
          setUserMessage("")
          setTitleMessage("")
        })
    }
  };

  return (
    <div className="bodyContact pb-8 md:flex md:flex-col md:items-center">
      <Navbar />
      <div className="rounded-lg md:w-10/12 md:flex md:my-5">
        <div className="flex flex-col m-5 p-5 md:m-0 bg-white md:w-1/2 rounded-l-lg">
          <h1 className="font-inter loginPageFormHeader text-2xl">
            Contact Us
          </h1>
          <p className="font-inter text-xs loginFormPara">
            we're here to help! Send us your qurry via the from below or send us
            an email at{" "}
            <a href="helpdesk@gmail.com" className="text-[#5FC3CA]">
              helpdesk@gmail.com
            </a>{" "}
            for any issue you're facing
          </p>
          <div className="flex flex-col my-4 space-y-5">
            <input
              type="text"
              className="bg-[#F4F4F4] rounded-t-lg border-b-2 border-[#C0C0C0] py-2 px-3"
              placeholder="Name"
              onChange={(event) => setUserName(event.target.value)}
              value={userName}
            />
            <input
              type="text"
              className="bg-[#F4F4F4] rounded-t-lg border-b-2 border-[#C0C0C0] py-2 px-3"
              placeholder="Email Address"
              onChange={(event) => setUserEmail(event.target.value)}
              value={userEmail}
            />

            <input
              type="text"
              className="bg-[#F4F4F4] rounded-t-lg border-b-2 border-[#C0C0C0] py-2 px-3"
              placeholder="title"
              onChange={(event) => setTitleMessage(event.target.value)}
              value={titleMessage}
            />

            <textarea
              className="bg-[#F4F4F4] rounded-t-lg border-b-2 border-[#C0C0C0] py-2 px-3"
              placeholder="type your message here"
              onChange={(event) => setUserMessage(event.target.value)}
              value={userMessage}
              cols="30"
              rows="10"
            ></textarea>
            <button
              className="font-segeo bg-[#FCC647] text-white transition-colors border-2 border-transparent hover:border-[#FCC647] hover:bg-transparent hover:text-[#FCC647] text-base py-2 px-6 rounded-lg"
              onClick={() => submitMessageFunc()}
            >
              Submit
            </button>
          </div>
        </div>
        <div className="hidden md:flex bg-[#FCC647] w-1/2 p-6 md:justify-center rounded-r-lg md:items-center">
          <img src="/support.png" alt="Support Image" />
        </div>
      </div>
    </div>
  );
}
