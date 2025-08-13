import express from "express";
import {
  getCart,
  addItemToCart,
  deleteItemFromCart,
  changeQuantity
} from "../controllers/cartController";
import authMiddleware from "../middlewares/authMiddleware";
import { errorHandler } from "../error-handler";

const cartRouter = express.Router();

// All cart operations require authentication
cartRouter.get("/", authMiddleware, errorHandler(getCart));
cartRouter.post("/", authMiddleware, errorHandler(addItemToCart));
cartRouter.delete("/:itemId", authMiddleware, errorHandler(deleteItemFromCart));
cartRouter.put("/:itemId", authMiddleware, errorHandler(changeQuantity));

export default cartRouter;
