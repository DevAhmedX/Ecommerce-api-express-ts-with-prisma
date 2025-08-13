import { Request, Response } from "express";
import { prisma } from "../db";
import { productSchema, productUpdateSchema } from "../schema/productSchema";
import { NotFoundException } from "../exceptions/NotFoundException";
import { ErrorCodes } from "../exceptions/httpException";

export const createProduct = async (req: Request, res: Response) => {
  const parsed = productSchema.parse(req.body);
  const product = await prisma.product.create({ data: parsed as any });
  res.json(product);
};

export const updateProduct = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const parsed = productUpdateSchema.parse(req.body);
  const product = await prisma.product.update({ where: { id }, data: parsed as any });
  res.json(product);
};

export const deleteProduct = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  await prisma.product.delete({ where: { id } });
  res.json({ message: "Deleted" });
};

export const listProducts = async (_req: Request, res: Response) => {
  const products = await prisma.product.findMany();
  res.json(products);
};

export const getProductById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) throw new NotFoundException("Product not found", ErrorCodes.PRODUCT_NOT_FOUND);
  res.json(product);
};

export const searchProducts = async (req: Request, res: Response) => {
  const q = String(req.query.q ?? "");
  const page = Number(req.query.page ?? 1);
  const pageSize = Number(req.query.pageSize ?? 10);

  const products = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } }
      ]
    },
    skip: (page - 1) * pageSize,
    take: pageSize
  });

  res.json({ page, pageSize, data: products });
};
