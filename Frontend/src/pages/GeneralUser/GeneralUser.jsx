import React, { useEffect, useState } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Link } from "react-router-dom";
import MemberCard from "../../components/MemberCard/MemberCard";
import {
  getMonthlyJoined,
  theeDayExpire,
  FourToSevenDayExpire,
  Expired,
  InActiveMembers,
} from "./data";

const GeneralUser = () => {
  const [header, setHeader] = useState("");
  const [data, setData] = useState([]);

  useEffect(() => {
    const func = sessionStorage.getItem("func");
    functionCall(func);
  }, []);

  const functionCall = async (func) => {
    switch (func) {
      case "monthlyJoined":
        setHeader("Monthly Joined Members");
        var datas = await getMonthlyJoined();
        console.log(datas);

        setData(datas.member);
        break;
      case "theeDayExpire":
        setHeader("Expiring In 3 Days Members");
        var datas = await theeDayExpire();
        console.log(datas);
        setData(datas.member);

        break;
      case "FourToSevenDayExpire":
        setHeader("Expiring In 4-7 Days Members");
        var datas = await FourToSevenDayExpire();
        setData(datas.member);
        break;
      case "Expired":
        setHeader("Expired Members");
        var datas = await Expired();
        setData(datas.member);
        break;
      case "InActiveMembers":
        setHeader("InActive Members");
        var datas = await InActiveMembers();
        setData(datas.member);
        break;
    }
  };
  return (
    <div className="text-black p-5 w-3/4 flex-col">
      {/* header banner */}
      <div className="border-2 bg-slate-900 flex justify-between w-full text-white rounded-lg p-3">
        <Link
          to={"/dashboard"}
          className="border-2 pl-3 pr-3 pt-1 pb-1 rounded-2xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-black"
        >
          <ArrowBackIcon /> Back To Dashboard
        </Link>
      </div>

      <div className="mt-5 text-xl text-slate-900">{header}</div>
      <div className="bg-slate-100 p-5 mt-5 rounded-lg grid  gap-2 grid-cols-3 overflow-x-auto h-[80%]">
        {data.map((item, index) => {
          return <MemberCard item={item} key={index} />;
        })}
      </div>
    </div>
  );
};

export default GeneralUser;
