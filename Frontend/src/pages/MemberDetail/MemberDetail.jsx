import React, { useEffect, useState } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate, useParams } from "react-router-dom";
import Arfat from "../../assets/Arfat.JPG";
import Switch from "react-switch";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { set } from "mongoose";

const MemberDetail = () => {
  const [renew, setRenew] = useState(false);
  const [status, setStatus] = useState("panding");
  const [data, setData] = useState(null);
  const navigate = useNavigate();
  const [membership, setMembership] = useState([]);
  const [planMember, setPlanMember] = useState("");
  const { id } = useParams();

  useEffect(() => {
    fetchData();
    fetchMembership();
  }, []);

  const fetchMembership = async () => {
    await axios
      .get("http://localhost:8080/plan/get-membership", {
        withCredentials: true,
      })
      .then((response) => {
        setMembership(response.data.membership);
        setPlanMember(response.data.membership[0]._id);
      })
      .catch((err) => {
        console.log(err);
        toast.error("Something went wrong");
      });
  };

  const fetchData = async () => {
    await axios
      .get(`http://localhost:8080/members/get-member/${id}`, {
        withCredentials: true,
      })
      .then((response) => {
        console.log(response);
        setData(response.data.member);
        setStatus(response.data.member.status);
        toast.success(response.data.message);
      })
      .catch((err) => {
        console.log(err);
        toast.error("Somthing wennt wrong");
      });
  };

  const handleSwitchBtn = async () => {
    let statuss = status === "Active" ? "panding" : "Active";
    await axios
      .post(
        `http://localhost:8080/members/change-status/${id}`,
        { status: statuss },
        {
          withCredentials: true,
        }
      )
      .then((response) => {
        toast.success("Status Change");
      })
      .catch((err) => {
        console.log(err);
        toast.error("Something went wrong");
      });
    setStatus(statuss);
  };

  const isDateInpast = (inputDate) => {
    const today = new Date();
    const givenDate = new Date(inputDate);

    return givenDate < today;
  };

  const handleOnChangeSelect = (event) => {
    let value = event.target.value;
    setPlanMember(value);
  };

  const handleRenewSaveBtn = async () => {
    await axios
      .put(
        `http://localhost:8080/members/update-member-plan/${id}`,
        { membership: planMember },
        { withCredentials: true }
      )
      .then((response) => {
        setData(response.data.member);
        toast.success(response.data.message);
      })
      .catch((err) => {
        console.log(err);
        toast.error("Something went wrong");
      });
  };

  return (
    <div className="w-3/4 text-black">
      <div
        onClick={() => {
          navigate(-1);
        }}
        className="border-2 w-fit cursor-pointer text-xl font-sans text-white p-2 rounded-xl bg-slate-900"
      >
        <ArrowBackIcon /> Go Back
      </div>
      <div className="mt-10 p-2 ">
        <div className="w-[100%] h-fit flex">
          <div className="w-1/3 mx-auto">
            <img src={data?.profilePic} alt="" className="w-full mx-auto" />
          </div>
          <div className="w-2/3 mt-5 text-xl p-5 ">
            <div className="mt-1 mb-2 text-2xl font-semibold">
              Name: {data?.name}
            </div>
            <div className="mt-1 mb-2 text-2xl font-semibold">
              Mobile No: {data?.mobileNo}
            </div>
            <div className="mt-1 mb-2 text-2xl font-semibold">
              Address: {data?.address}
            </div>
            <div className="mt-1 mb-2 text-2xl font-semibold">
              Joined date:{" "}
              {data?.createdAt.slice(0, 10).split("-").reverse().join("-")}
            </div>
            <div className="mt-1 mb-2 text-2xl font-semibold">
              Next Bill Date:{" "}
              {data?.nextBillDate.slice(0, 10).split("-").reverse().join("-")}
            </div>
            <div className="mt-1 mb-2 flex gap-4 text-2xl font-semibold">
              Status :
              <Switch
                onColor="#6366F1"
                checked={status === "Active"}
                onChange={() => {
                  handleSwitchBtn();
                }}
              />
            </div>

            {isDateInpast(data?.nextBillDate) && (
              <div
                onClick={() => {
                  setRenew((prev) => !prev);
                }}
                className={`mt-1 rounded-lg p-3 border-2 border-slate-900 text-center ${
                  renew && status === "Active"
                    ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white"
                    : null
                } w-full md:w-1/2 cursor-pointer hover:text-white hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 `}
              >
                Renew
              </div>
            )}
            {renew && status === "Active" ? (
              <div className="rounded-lg p-3 mt-5 mb-5 h-fit bg-slate-50 md:w-[50%]">
                <div className="w-full ">
                  <div className="my-5">
                    <div>Membership</div>
                    <select
                      value={planMember}
                      onChange={handleOnChangeSelect}
                      className="w-full border-2 p-2 rounded-lg"
                    >
                      {membership.map((item, index) => {
                        return (
                          <option value={item._id} key={index}>
                            {item.months} Months Membership
                          </option>
                        );
                      })}
                    </select>
                    <div
                      className={`mt-3 rounded-lg p-3 border-2 border-slate-900 text-center w-1/2 mx-auto cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 `}
                      onClick={() => {
                        handleRenewSaveBtn();
                      }}
                      o
                    >
                      Save
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default MemberDetail;
