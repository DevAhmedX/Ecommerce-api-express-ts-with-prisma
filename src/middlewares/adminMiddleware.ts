import { Response, NextFunction } from "express";
import { RequestWithUser } from "../types/express"; 

export const adminMiddleware = (req: RequestWithUser, res: Response, next: NextFunction) => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized: no user attached" });
  }

  if (req.user.role === "ADMIN") {
    return next();
  }

  return res.status(403).json({ message: "Forbidden: not admin" });
};
