import React, { useState } from "react";
import "./SignUp.css";
import Modal from "../Modal/Modal.jsx";
import ForgotPassword from "../forgotPassword/ForgotPassword.jsx";
import axios from "axios";
import Stack from "@mui/material/Stack";
import LinearProgress from "@mui/material/LinearProgress";
import { toast, ToastContainer } from "react-toastify";

const SignUp = () => {
  const [forgotPassword, setForgotPassword] = useState(false);
  const [inputField, setInputField] = useState({
    gymName: "",
    email: "",
    userName: "",
    password: "",
    profilePic:
      "https://images.pexels.com/photos/1229356/pexels-photo-1229356.jpeg",
  });
  const [loaderImg, setLoderImg] = useState(false);

  const handleClose = () => {
    setForgotPassword((prev) => !prev);
  };

  const handleOnChange = (event, name) => {
    setInputField({ ...inputField, [name]: event.target.value });
  };
  // console.log(inputField);

  const uploadImage = async (event) => {
    setLoderImg(true);
    console.log("image uploading");

    const files = event.target.files;
    const data = new FormData();
    data.append("file", files[0]);

    // dng2hcygc

    data.append("upload_preset", "gym-management");

    try {
      const response = await axios.post(
        "https://api.cloudinary.com/v1_1/dng2hcygc/image/upload",
        data
      );
      console.log(response);
      const imageUrl = response.data.url;
      setInputField({ ...inputField, ["profilePic"]: imageUrl });
      setLoderImg(false);
    } catch (error) {
      console.log(error);
      setLoderImg(false);
    }
  };

  const handleRegister = async () => {
    await axios
      .post("http://localhost:8080/auth/register", inputField)
      .then((resp) => {
        const successsMessage = resp.data.message;
        toast.success(successsMessage);
      })
      .catch((err) => {
        const errorMessage = err.response.data.error;
        toast.error(errorMessage);
      });
  };

  return (
    <div className="custom-signup w-1/3 p-10 mt-20 ml-20 bg-white/50 rounded  h-[450px] overflow-y-auto ">
      <div className="font-sans text-white text-center text-3xl">
        Register Your Gym
      </div>
      <input
        value={inputField.email}
        onChange={(event) => {
          handleOnChange(event, "email");
        }}
        type="text"
        className="w-full my-10 p-2 border border-gray-300 rounded bg-white text-black"
        placeholder="Enter Email"
      />
      <input
        type="text"
        value={inputField.gymName}
        onChange={(event) => {
          handleOnChange(event, "gymName");
        }}
        className="w-full mb-10 p-2 border border-gray-300 rounded bg-white text-black"
        placeholder="Enter Gym Name"
      />
      <input
        value={inputField.userName}
        onChange={(event) => {
          handleOnChange(event, "userName");
        }}
        type="text"
        className="w-full mb-10 p-2 border border-gray-300 rounded bg-white text-black"
        placeholder="Enter User name"
      />

      <input
        value={inputField.password}
        onChange={(event) => {
          handleOnChange(event, "password");
        }}
        type="password"
        className="w-full mb-10 p-2 border border-gray-300 rounded bg-white text-black"
        placeholder="Enter your password"
      />
      <input
        onChange={(e) => {
          uploadImage(e);
        }}
        type="file"
        className="file:mr-4 file:mb-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 text-gray-700"
      />
      {loaderImg && (
        <Stack sx={{ width: "100%", color: "grey.500" }} spacing={2}>
          <LinearProgress color="secondary" />
        </Stack>
      )}
      <img
        src={inputField.profilePic}
        alt="profilePic"
        className="h-[200px] w-[250px] mb-10 rounded-xl"
      />
      <div
        className="p-2 w-[80%] border-2 bg-slate-800 mx-auto rounded-lg text-white text-center text-lg hover:bg-white hover:text-black font-semibold cursor-pointer"
        onClick={() => handleRegister()}
      >
        Register
      </div>
      <div
        className="p-2 mt-5 w-[80%] border-2 bg-slate-800 mx-auto rounded-lg text-white text-center text-lg hover:bg-white hover:text-black font-semibold cursor-pointer"
        onClick={() => handleClose()}
      >
        Forgot Password
      </div>
      {forgotPassword && (
        <Modal
          header="Forgot Password"
          handleClose={handleClose}
          content={<ForgotPassword />}
        />
      )}
      <ToastContainer />
    </div>
  );
};

export default SignUp;
