import React from "react";
import Login from "../../components/login/Login";
import SignUp from "../../components/SignUp/SignUp";

const Home = () => {
  return (
    <div className="w-full h-[100vh]">
      <div className="border-2 border-slate-800 bg-slate-800 text-white p-2 font-semibold text-xl">
        Welcome To Gym Management System
      </div>
      <div className="w-full bg-cover flex justify-center  h-[100%] bg-[url(https://wallpapercave.com/wp/wp12424948.jpg)]">
        <div className="w-full lg:flex gap-32">
          <Login />

          <SignUp />
        </div>
      </div>
    </div>
  );
};

export default Home;
