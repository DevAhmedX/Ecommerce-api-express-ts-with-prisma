import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "../db";
import { JWT_SECRET_CODE } from "../secrets";
import { UnauthorizedException } from "../exceptions/unauthorizedException";
import { ErrorCodes } from "../exceptions/httpException";

interface JwtPayload { userId: number }

const authMiddleware = async (req: Request, _res: Response, next: NextFunction) => {
  if (!JWT_SECRET_CODE) {
    return next(new UnauthorizedException("JWT secret missing", ErrorCodes.JWT_SECRET_MISSING));
  }
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return next(new UnauthorizedException("No token", ErrorCodes.UNAUTHORIZED));

  try {
    const payload = jwt.verify(token, JWT_SECRET_CODE) as JwtPayload;
    const user = await prisma.user.findUnique({ where: { id: payload.userId } });
    if (!user) return next(new UnauthorizedException("User not found", ErrorCodes.USER_NOT_FOUND));
    (req as any).user = user;
    next();
  } catch {
    return next(new UnauthorizedException("Invalid token", ErrorCodes.JWT_SECRET_INVALID));
  }
};
export default authMiddleware;
