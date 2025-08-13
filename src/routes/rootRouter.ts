import express, { Router } from "express";
import userRouter from "./userRouter";
import cartRouter from "./cartRouter";
import productRouter from "./productsRouter";
import orderRouter from "./orderRouter";

const rootRouter: Router = express.Router();

rootRouter.use("/users", userRouter);
rootRouter.use("/cart", cartRouter);
rootRouter.use("/products", productRouter);
rootRouter.use("/orders", orderRouter);

export default rootRouter;
