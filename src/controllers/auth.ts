import { Request, Response, NextFunction } from "express";
import { hashSync, compareSync } from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../db";
import { JWT_SECRET_CODE } from "../secrets";
import { signUpSchema } from "../schema/userSchema";
import { BadRequestsException } from "../exceptions/badRequests";
import { ErrorCodes } from "../exceptions/httpException";

export const signup = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, password } = signUpSchema.parse(req.body);

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return next(new BadRequestsException("User already exists", ErrorCodes.USER_ALREADY_EXISTS));
    }

    const hashed = hashSync(password, 10);
    const user = await prisma.user.create({
      data: { name, email, password: hashed, role: "USER" }
    });

    if (!JWT_SECRET_CODE) {
      return next(new BadRequestsException("JWT secret missing", ErrorCodes.JWT_SECRET_MISSING));
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET_CODE, { expiresIn: "1h" });
    await prisma.user.update({ where: { id: user.id }, data: { token } });

    res.status(201).json({ user, token });
  } catch (err) {
    next(err);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body as { email: string; password: string };

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return next(new BadRequestsException("User not found", ErrorCodes.USER_NOT_FOUND));

    const ok = compareSync(password, user.password);
    if (!ok) return next(new BadRequestsException("Incorrect password", ErrorCodes.INCORRECT_PASSWORD));

    if (!JWT_SECRET_CODE) {
      return next(new BadRequestsException("JWT secret missing", ErrorCodes.JWT_SECRET_MISSING));
    }
    const token = jwt.sign({ userId: user.id }, JWT_SECRET_CODE, { expiresIn: "1h" });
    await prisma.user.update({ where: { id: user.id }, data: { token } });

    res.json({ user, token });
  } catch (err) {
    next(err);
  }
};
