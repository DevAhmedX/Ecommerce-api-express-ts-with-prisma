import express from "express";
import {
  createOrder,
  getOrders,
  getOrderById,
  addOrderEvent,
  deleteOrder
} from "../controllers/orderController";
import authMiddleware from "../middlewares/authMiddleware";
import {adminMiddleware} from "../middlewares/adminMiddleware";
import { errorHandler } from "../error-handler";

const orderRouter = express.Router();

// Authenticated users
orderRouter.post("/", authMiddleware, errorHandler(createOrder));
orderRouter.get("/", authMiddleware, errorHandler(getOrders));
orderRouter.get("/:id", authMiddleware, errorHandler(getOrderById));

// Only admins can add events or delete orders
orderRouter.post("/:id/events", authMiddleware, adminMiddleware, errorHandler(addOrderEvent));
orderRouter.delete("/:id", authMiddleware, adminMiddleware, errorHandler(deleteOrder));

export default orderRouter;
