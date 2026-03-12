const express = require("express");
require("dotenv").config();
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();
const port = process.env.PORT;

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// DB connection
require("./DB-Connections/Conn.js");

// Routes
const GymRoutes = require("./Routes/gym.js");
const membershipRoutes = require("./Routes/membership.js");
const MemberRoutes = require("./Routes/member.js");

app.use("/auth", GymRoutes);
app.use("/plan", membershipRoutes);
app.use("/members", MemberRoutes);

app.listen(port, () => {
  console.log(`server is listening is:http://localhost:${port}`);
});
