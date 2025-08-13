import { Request, Response } from "express";
import { User } from "@prisma/client";
import { prisma } from "../db";
import * as errors from "../errors";

interface RequestWithUser extends Request {
  user: User;
}

export const getUserProfile = async (req: RequestWithUser, res: Response) => {
  try {
    const user = req.user;
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
};

export const updateUserProfile = async (req: RequestWithUser, res: Response) => {
  try {
    const updatedUser = await prisma.user.update({
      where: { id: req.user.id },
      data: req.body,
    });
    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ error: "Unable to update profile" });
  }
};

export const deleteUserProfile = async (req: RequestWithUser, res: Response) => {
  try {
    await prisma.user.delete({
      where: { id: req.user.id },
    });
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Unable to delete profile" });
  }
};
