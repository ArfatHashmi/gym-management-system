import React from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";

const Loader = () => {
  return (
    <div className="absolute inset-0 flex justify-center items-center">
      <CircularProgress size="10rem" sx={{ color: "white" }} />
    </div>
  );
};

export default Loader;
