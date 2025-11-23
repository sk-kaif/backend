import express from "express";
import {
  validateRegisterUser,
  validateLoginUser,
} from "../middleware/validator.js";
import {
  registerUser,
  loginUser,
  getProfile,
  uploadUserAvatar,
} from "../controllers/userController.js";
import { protect } from "../middleware/protect.js";
import { uploadAvatar } from "../middleware/multerConfig.js";
const userRouter = express.Router();

userRouter.route("/registered").post(validateRegisterUser, registerUser);
userRouter.route("/login").post(validateLoginUser, loginUser);
userRouter.route("/profile").get(protect, getProfile);
userRouter.route("/profile").post(protect, uploadAvatar, uploadUserAvatar);
export default userRouter;
