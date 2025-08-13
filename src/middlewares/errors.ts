import { Request, Response, NextFunction } from "express";

export const errorMiddleware = (err: any, _req: Request, res: Response, _next: NextFunction) => {
  if (err.statusCode && err.message) {
    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
      errorCode: err.errorCode || null,
      details: err.details || null,
    });
  }

  console.error(err);
  res.status(500).json({
    status: "error",
    message: "Internal Server Error",
  });
};
