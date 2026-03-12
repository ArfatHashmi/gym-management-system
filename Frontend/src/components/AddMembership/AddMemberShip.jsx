import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

const AddMemberShip = ({ handleClose }) => {
  const [inputField, setInputField] = useState({ months: "", price: "" });
  const [membership, setMembership] = useState([]);

  const handleOnChange = (event, name) => {
    setInputField({ ...inputField, [name]: event.target.value });
  };

  const fetchMembership = async () => {
    await axios
      .get("http://localhost:8080/plan/get-membership", {
        withCredentials: true,
      })
      .then((res) => {
        // console.log(res);
        setMembership(res.data.membership);
        toast.success(res.data.membership.length + " Membership Fetched");
      })
      .catch((err) => {
        console.log(err);
        toast.error("Something wrong Happened");
      });
  };

  useEffect(() => {
    fetchMembership();
  }, []);

  const handleAddMembership = async () => {
    await axios
      .post("http://localhost:8080/plan/add-membership", inputField, {
        withCredentials: true,
      })
      .then((response) => {
        handleClose();
        toast.success(response.data.message);
      })
      .catch((err) => {
        console.log(err);
        toast.error("Something wrong Happened");
      });
  };

  return (
    <div className="text-black">
      <div className="flex flex-wrap gap-5 items-center justify-center">
        {membership.map((item, index) => {
          return (
            <div
              key={index}
              className="text-lg bg-slate-900 text-white border-2 pl-2 pr-2 flex-col gap-3 justify-between pt-1 pb-1 rounded-xl font-semibold hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
            >
              <div>{item.months} Months Membership</div>
              <div>&#8377; {item.price}</div>
            </div>
          );
        })}
      </div>

      <hr className="mt-10 mb-10" />
      <div className="flex gap-10 mb-10">
        <input
          value={inputField.months}
          onChange={(event) => {
            handleOnChange(event, "months");
          }}
          type="Number"
          placeholder="Add No. of Months"
          className="border-2 rounded-lg text-lg w-1/3 h-1/2 p-2 "
        />

        <input
          value={inputField.price}
          onChange={(event) => {
            handleOnChange(event, "price");
          }}
          type="Number"
          placeholder="Add Price"
          className="border-2 rounded-lg text-lg w-1/3 h-1/2 p-2 "
        />
        <div
          onClick={() => {
            handleAddMembership();
          }}
          className="text-lg border-2 p-1 w-auto mt-0 rounded-xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 "
        >
          Add +
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default AddMemberShip;
