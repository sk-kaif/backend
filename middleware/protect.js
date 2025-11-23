import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";

export const protect = async (req, res, next) => {
  try {
    let token;
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        status: "error",
        message: "No token, access denied",
      });
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById(decode.id).select("-password");

    req.user = user;
    next();
  } catch (error) {
    console.error("Token Error:", error);
    res.status(401).json({
      status: "error",
      message: "Invalid token",
    });
  }
};
