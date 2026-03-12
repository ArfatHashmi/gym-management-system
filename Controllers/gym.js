const Gym = require("../Modals/gym.js");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const nodemailer = require("nodemailer");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { userName, password, gymName, profilePic, email } = req.body;

    const isExist = await Gym.findOne({ userName });

    if (isExist) {
      return res.status(400).json({
        error: "UserName Already Exist ,Please try with Another UserName",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newGym = new Gym({
      userName,
      password: hashedPassword,
      gymName,
      profilePic,
      email,
    });
    await newGym.save();

    return res.status(201).json({
      message: "User registered successsfully",
      success: "Yes",
      data: newGym,
    });
  } catch (err) {
    return res.status(500).json({
      error: "server Error",
    });
  }
};

const cookieOptions = {
  httpOnly: true,
  secure: false,
  sameSite: "lax",
};

exports.login = async (req, res) => {
  try {
    const { userName, password } = req.body;

    const gym = await Gym.findOne({ userName });

    if (gym && (await bcrypt.compare(password, gym.password))) {
      const token = jwt.sign({ gym_id: gym._id }, process.env.JWT_SecretKey);
      res.cookie("cookie_token", token, cookieOptions);

      res.json({
        message: "Logged in successfully",
        success: "true",
        gym,
        token,
      });
    } else {
      return res.status(400).json({ error: "Invalid credential" });
    }
  } catch (err) {
    return res.status(500).json({
      error: "server error",
    });
  }
};

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SENDER_EMAIL,
    pass: process.env.EMAIL_PASSWORD,
  },
});

exports.senOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const gym = await Gym.findOne({ email });
    if (!gym) {
      return res.status(400).json({ message: "Gym not found" });
    }

    // Generate OTP
    const buffer = crypto.randomBytes(4);
    const token = (buffer.readUInt32BE(0) % 900000) + 100000;

    gym.resetPasswordToken = token;
    gym.resetPasswordExpires = Date.now() + 3600000; //1 hour expire
    await gym.save();

    const mailOptions = {
      from: process.env.SENDER_EMAIL, // better to use env
      to: email,
      subject: "Password Reset",
      text: `You requested a password reset. Your OTP is: ${token}`,
    };

    // Correct callback signature
    transporter.sendMail(mailOptions, (err, info) => {
      if (err) {
        console.error("Email send error:", err);
        return res
          .status(500)
          .json({ error: "server error", errorMsg: err.message });
      } else {
        console.log("Email sent:", info.response);
        return res
          .status(200)
          .json({ message: "OTP Sent To Your Email", otp: token });
      }
    });
  } catch (err) {
    console.error("Send OTP Error:", err);
    return res
      .status(500)
      .json({ error: "Server Error", errorMsg: err.message });
  }
};

exports.checkOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const gym = await Gym.findOne({
      email,
      resetPasswordToken: otp,
      resetPasswordExpires: { $gt: Date.now() },
    });
    if (!gym) {
      return res.status(400).json({ error: "otp is invalid or expire" });
    }
    res.status(200).json({ message: "OTP is Successfully Verified" });
  } catch (error) {
    res.status(500).json({ error: "server error" });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    const gym = await Gym.findOne({ email });

    if (!gym) {
      return res
        .status(400)
        .json({ error: "Some technical Issue,Please tyr again later" });
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    gym.password = hashedPassword;
    gym.resetPasswordToken = undefined;
    gym.resetPasswordExpires = undefined;

    await gym.save();

    res.status(200).json({ message: "Password Reset Successfully" });
  } catch (error) {
    console.log(error);

    res.status(500).json({ error: "server error" });
  }
};

exports.logout = async (req, res) => {
  res
    .clearCookie("cookie_token", cookieOptions)
    .json({ message: "Logout out successfully" });
};
