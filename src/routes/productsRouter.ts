import { Router } from "express";
import {
  createProduct,
  updateProduct,
  deleteProduct,
  listProducts,
  getProductById,
  searchProducts,
} from "../controllers/productsController";
import authMiddleware from "../middlewares/authMiddleware";
import { adminMiddleware } from "../middlewares/adminMiddleware";
import { errorHandler } from "../error-handler";

const ProductRouter: Router = Router();

// Public
ProductRouter.get("/", errorHandler(listProducts));
ProductRouter.get("/search", errorHandler(searchProducts));
ProductRouter.get("/:id", errorHandler(getProductById));

// Admin
ProductRouter.post("/", [authMiddleware, adminMiddleware], errorHandler(createProduct));
ProductRouter.put("/:id", [authMiddleware, adminMiddleware], errorHandler(updateProduct));
ProductRouter.delete("/:id", [authMiddleware, adminMiddleware], errorHandler(deleteProduct));

export default ProductRouter;
