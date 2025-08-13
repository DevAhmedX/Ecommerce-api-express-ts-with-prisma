import express from "express";
import {
  getUserProfile,
  updateUserProfile,
  deleteUserProfile
} from "../controllers/userController";
import authMiddleware from "../middlewares/authMiddleware";
import {adminMiddleware} from "../middlewares/adminMiddleware";

const userRouter = express.Router();

// All user actions require authentication
userRouter.get("/:id", authMiddleware, getUserProfile);
userRouter.put("/:id", authMiddleware, updateUserProfile);

// Only admins can delete a user
userRouter.delete("/:id", authMiddleware, adminMiddleware, deleteUserProfile);

export default userRouter;
