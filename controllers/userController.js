import { generateToken } from "../helper/generateToken.js";
import userModel from "../models/userModel.js";

const registerUser = async (req, res, next) => {
  try {
    const isAlreadyUser = await userModel.findOne({ email: req.body.email });
    if (isAlreadyUser) {
      return res.status(409).json({
        message: "user already exist",
      });
    }

    const user = await userModel.create(req.body);
    const token = generateToken(user._id);

    res.status(201).json({
      status: "success",
      message: "user create successful",
      data: {
        id: user._id,
        username: user.fullName,
        email: user.email,
        token: token,
      },
    });
  } catch (error) {
    res.status(400).json({
      status: "error",
      message: error.message, // Jaise validation error
    });
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email: email }).select("+password");
    console.log("User Object:", user);
    if (!user) {
      return res.status(401).json({
        status: "error",
        message: "Invalid email or password",
      });
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        status: "error",
        message: "Invalid email or password", // Security: Specific mat batao (email galat ya password?)
      });
    }

    const token = generateToken(user._id);

    return res.status(200).json({
      status: "success",
      message: "Login successful",
      data: {
        token,
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login Error:", error); // Log karo
    res.status(500).json({
      status: "error",
      message: "Server error. Please try again later.",
    });
  }
};

const getProfile = async (req, res, next) => {
  try {
    const user = req.user;
    console.log("Fetched User Profile:", user);
    res.status(200).json({
      status: "success",
      data: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.log("error in getProfile");
  }
};

const logoutUser = async (req, res, next) => {
  try {
    res.status(200).json({
      status: "success",
      message: "Logged out successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Logout error",
    });
  }
};

const uploadUserAvatar = async (req, res) => {
  try {
    console.log(req);
  } catch (error) {
    console.error("Upload Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Upload failed",
    });
  }
};
export { registerUser, loginUser, logoutUser, getProfile, uploadUserAvatar };
