import { Response } from "express";
import { prisma } from "../db";
import { RequestWithUser } from "../types/express";
import { NotFoundException } from "../exceptions/NotFoundException";
import { ErrorCodes } from "../exceptions/httpException";

export const addItemToCart = async (req: RequestWithUser, res: Response) => {
  const { productId, quantity } = req.body as { productId: number; quantity?: number };
  const userId = req.user.id;

  const product = await prisma.product.findUnique({ where: { id: Number(productId) } });
  if (!product) throw new NotFoundException("Product not found", ErrorCodes.PRODUCT_NOT_FOUND);

  let cart = await prisma.cart.findFirst({ where: { userId } });
  if (!cart) cart = await prisma.cart.create({ data: { userId } });

  const existing = await prisma.cartItem.findFirst({
    where: { cartId: cart.id, productId: Number(productId) }
  });

  if (existing) {
    const updated = await prisma.cartItem.update({
      where: { id: existing.id },
      data: { quantity: existing.quantity + (quantity ?? 1) }
    });
    return res.json(updated);
  }

  const item = await prisma.cartItem.create({
    data: { cartId: cart.id, productId: Number(productId), quantity: quantity ?? 1 }
  });

  res.status(201).json(item);
};

export const getCart = async (req: RequestWithUser, res: Response) => {
  const cart = await prisma.cart.findFirst({
    where: { userId: req.user.id },
    include: { items: { include: { product: true } } }
  });
  res.json(cart ?? { items: [] });
};

export const deleteItemFromCart = async (req: RequestWithUser, res: Response) => {
  const id = Number(req.params.id);

  const item = await prisma.cartItem.findUnique({ where: { id } });
  if (!item) throw new NotFoundException("Cart item not found", ErrorCodes.ADDRESS_NOT_FOUND);

  // Optional: ensure ownership via cart.userId === req.user.id
  const cart = await prisma.cart.findUnique({ where: { id: item.cartId } });
  if (!cart || cart.userId !== req.user.id) {
    throw new NotFoundException("Item not found", ErrorCodes.ADDRESS_DOES_NOT_BELONG);
  }

  await prisma.cartItem.delete({ where: { id } });
  res.json({ message: "Deleted" });
};

export const changeQuantity = async (req: RequestWithUser, res: Response) => {
  const id = Number(req.params.id);
  const { quantity } = req.body as { quantity: number };

  const item = await prisma.cartItem.findUnique({ where: { id } });
  if (!item) throw new NotFoundException("Cart item not found", ErrorCodes.ADDRESS_NOT_FOUND);

  const cart = await prisma.cart.findUnique({ where: { id: item.cartId } });
  if (!cart || cart.userId !== req.user.id) {
    throw new NotFoundException("Item not found", ErrorCodes.ADDRESS_DOES_NOT_BELONG);
  }

  const updated = await prisma.cartItem.update({ where: { id }, data: { quantity } });
  res.json(updated);
};
