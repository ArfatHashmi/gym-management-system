import React, { useEffect, useState } from "react";
import AddM from "../../assets/AddM.png";
import axios from "axios";
import Stack from "@mui/material/Stack";
import LinearProgress from "@mui/material/LinearProgress";
import { ToastContainer, toast } from "react-toastify";

const AddMembers = () => {
  const [inputField, setInputField] = useState({
    name: "",
    mobileNo: "",
    address: "",
    membership: "",
    profilePic: AddM,
    joiningDate: "",
  });

  const [imgLoder, setImgLoder] = useState(false);
  const [membershipList, setMembershipList] = useState([]);
  const [selectOption, setSelectOption] = useState("");

  const handleOnChange = (event, name) => {
    setInputField({ ...inputField, [name]: event.target.value });
  };
  console.log(inputField);

  const uploadImage = async (event) => {
    setImgLoder(true);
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

      const imageUrl = response.data.url;
      setInputField({ ...inputField, ["profilePic"]: imageUrl });
      setImgLoder(false);
    } catch (error) {
      console.log(error);
      setImgLoder(false);
    }
  };

  const fetchMembership = async () => {
    await axios
      .get("http://localhost:8080/plan/get-membership", {
        withCredentials: true,
      })
      .then((response) => {
        setMembershipList(response.data.membership);
        if (response.data.membership.length === 0) {
          return toast.error("No any Membership added yet", {
            className: "text-lg",
          });
        } else {
          let a = response.data.membership[0]._id;
          setSelectOption(a);
          setInputField({ ...inputField, membership: a });
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    console.log(inputField);

    fetchMembership();
  }, []);

  const handleOnChangeSelect = (event) => {
    let value = event.target.value;
    setSelectOption(value);
    setInputField({ ...inputField, membership: value });
  };

  const handleRegisterButton = async () => {
    await axios
      .post("http://localhost:8080/members/register-member", inputField, {
        withCredentials: true,
      })
      .then((res) => {
        toast.success("Added Successfully");
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      })
      .catch((err) => {
        console.log(err);
        toast.error("Somethine wrong happened");
      });
  };

  return (
    <div className="text-black">
      <div className="grid grid-cols-2 gap-5 text-lg">
        {/* input Add New members */}

        <input
          value={inputField.name}
          onChange={(event) => {
            handleOnChange(event, "name");
          }}
          type="text"
          placeholder="Name of the Joinee"
          className="border-2 w-[90%] pl-3 pr-3 pt-2 pb-2 border-slate-400 rounded-md h-12"
        />
        <input
          value={inputField.mobileNo}
          onChange={(event) => {
            handleOnChange(event, "mobileNo");
          }}
          type="text"
          placeholder="Mobile No.."
          className="border-2 w-[90%] pl-3 pr-3 pt-2 pb-2 border-slate-400 rounded-md h-12"
        />
        <input
          value={inputField.address}
          onChange={(event) => {
            handleOnChange(event, "address");
          }}
          type="text"
          placeholder="Enter Address"
          className="border-2 w-[90%] pl-3 pr-3 pt-2 pb-2 border-slate-400 rounded-md h-12"
        />
        <input
          value={inputField.joiningDate}
          onChange={(event) => {
            handleOnChange(event, "joiningDate");
          }}
          type="date"
          className="border-2 w-[90%] pl-3 pr-3 pt-2 pb-2 border-slate-400 rounded-md h-12"
        />

        {/* DropDown memberShip Options */}
        <select
          value={selectOption}
          onChange={handleOnChangeSelect}
          className="border-2 w-[90%] h-12 pt-2 pb-2 p-2 border-slate-400 rounded-md placeholder:text-gray"
        >
          {membershipList.map((item, index) => {
            return (
              <option key={index} value={item._id}>
                {item.months} Months Membership
              </option>
            );
          })}
        </select>

        <input
          onChange={(e) => {
            uploadImage(e);
          }}
          type="File"
          className=" file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 text-gray-700   "
        />

        <div className="w-1/4">
          <img
            src={inputField.profilePic}
            alt="image"
            className="w-full h-full rounded-full"
          />
          {imgLoder && (
            <Stack sx={{ width: "100%", color: "grey.500" }} spacing={2}>
              <LinearProgress color="secondary" />
            </Stack>
          )}
        </div>

        <div
          onClick={() => handleRegisterButton()}
          className="p-2 border-2 mt-5 w-28 text-lg h-14 text-center  bg-slate-900 text-white rounded-xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 "
        >
          Register
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default AddMembers;
