import axios from "axios";

const getMonthlyJoined = async () => {
  try {
    const response = await axios.get(
      "http://localhost:8080/members/monthly-member",
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.log("Error fetching data:", error);
    throw error;
  }
};

const theeDayExpire = async () => {
  try {
    const response = await axios.get(
      "http://localhost:8080/members/within-3-days-expiring",
      { withCredentials: true }
    );
    return response.data;
  } catch {
    console.log("error fetching data:", error);
    throw error;
  }
};

const FourToSevenDayExpire = async () => {
  try {
    const response = await axios.get(
      "http://localhost:8080/members/within-3-days-expiring",
      { withCredentials: true }
    );
    return response.data;
  } catch {
    console.log("error fetching data:", error);
    throw error;
  }
};

const Expired = async () => {
  try {
    const response = await axios.get(
      "http://localhost:8080/members/expired-member",
      { withCredentials: true }
    );
    return response.data;
  } catch {
    console.log("error fetching data:", error);
    throw error;
  }
};

const InActiveMembers = async () => {
  try {
    const response = await axios.get(
      "http://localhost:8080/members/inactive-member",
      { withCredentials: true }
    );
    return response.data;
  } catch {
    console.log("error fetching data:", error);
    throw error;
  }
};

export {
  getMonthlyJoined,
  theeDayExpire,
  FourToSevenDayExpire,
  Expired,
  InActiveMembers,
};
