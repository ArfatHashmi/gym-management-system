import React, { useState } from "react";
import Loader from "../Loader/Loader.jsx";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

const ForgotPassword = () => {
  const [emailSubmit, setEmailSubmit] = useState(false);
  const [otpValidate, setOtpValidate] = useState(false);
  const [loader, setLoader] = useState(false);
  const [contentVal, setContentVal] = useState("Submit Your Email");
  const [inputField, setInputField] = useState({
    email: "",
    otp: "",
    newPassword: "",
  });

  const handleSubmit = () => {
    if (!emailSubmit) {
      sendOtp();
    } else if (emailSubmit && !otpValidate) {
      // setOtpValidate(true);
      // setContentVal("Submit Your New Password");
      verifyOTP();
    } else {
      changePassword();
    }
  };

  const changePassword = async () => {
    if (!inputField.newPassword) {
      toast.error("Please enter new password");
      return;
    }

    setLoader(true);
    await axios
      .post("http://localhost:8080/auth/reset-password", {
        email: inputField.email,
        newPassword: inputField.newPassword,
      })
      .then((response) => {
        toast.success(response.data.message);
        setLoader(false);
      })
      .catch((err) => {
        toast.error("Some technical issue in sending mail");
        console.log(err);
        setLoader(false);
      });
  };

  const verifyOTP = async () => {
    setLoader(true);
    await axios
      .post("http://localhost:8080/auth/reset-password/checkOtp", {
        email: inputField.email,
        otp: inputField.otp,
      })
      .then((response) => {
        setOtpValidate(true);
        setContentVal("Submit Your New Password");
        toast.success(response.data.message);
        setLoader(false);
      })
      .catch((err) => {
        toast.error("Some technical issue in sending mail");
        console.log(err);
        setLoader(false);
      });
  };

  const sendOtp = async () => {
    setLoader(true);
    await axios
      .post("http://localhost:8080/auth/reset-password/sendOtp", {
        email: inputField.email,
      })
      .then((response) => {
        setEmailSubmit(true);
        setContentVal("Submit Your OTP");
        toast.success(response.data.message);
        setLoader(false);
      })
      .catch((err) => {
        toast.error("Some technical issue in sending mail");
        console.log(err);
        setLoader(false);
      });
  };

  const handleOnChange = (event, name) => {
    setInputField({ ...inputField, [name]: event.target.value });
  };
  console.log(inputField);

  return (
    <div className="w-full">
      <form
        onSubmit={(e) => {
          e.preventDefault(); // Form submit hone se page reload na ho
          handleSubmit();
        }}
      >
        <div className="w-full mb-5">
          <div>Enter Your Email</div>
          <input
            value={inputField.email}
            onChange={(event) => {
              handleOnChange(event, "email");
            }}
            type="text"
            className="w-1/2 p-2 border-2 border-slate-400 rounded-lg"
            placeholder="Enter Email"
          />
        </div>

        {emailSubmit && (
          <div className="w-full mb-5">
            <div>Enter Your OTP</div>
            <input
              value={inputField.otp}
              onChange={(event) => {
                handleOnChange(event, "otp");
              }}
              type="text"
              className="w-1/2 p-2 border-2 border-slate-400 rounded-lg"
              placeholder="Enter OTP"
            />
          </div>
        )}

        {otpValidate && (
          <div className="w-full mb-5">
            <div>Enter Your New Password</div>
            <input
              value={inputField.newPassword}
              onChange={(event) => {
                handleOnChange(event, "newPassword");
              }}
              type="password"
              className="w-1/2 p-2 border-2 border-slate-400 rounded-lg"
              placeholder="Enter new password"
            />
          </div>
        )}

        <button
          type="submit"
          className="bg-slate-800 text-white mx-auto w-2/3 p-2 text-center rounded-lg font-semibold cursor-pointer border-2 hover:bg-white hover:text-black"
        >
          {contentVal}
        </button>
      </form>

      {loader && <Loader />}
      <ToastContainer />
    </div>
  );
};

export default ForgotPassword;
