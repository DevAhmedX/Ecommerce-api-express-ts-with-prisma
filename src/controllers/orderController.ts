import { Request, Response } from "express";
import { PrismaClient, OrderEventStatus } from "@prisma/client";

const prisma = new PrismaClient();

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { userId, addressId, items } = req.body;

    if (!userId || !addressId || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Invalid order data" });
    }

    const order = await prisma.order.create({
      data: {
        userId,
        addressId,
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
        events: {
          create: {
            status: OrderEventStatus.PENDING, 
          },
        },
      },
      include: {
        items: true,
        events: true,
      },
    });

    res.status(201).json(order);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getOrders = async (_req: Request, res: Response) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        items: { include: { product: true } },
        events: true,
        user: true,
        address: true,
      },
    });
    res.json(orders);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getOrderById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const order = await prisma.order.findUnique({
      where: { id: Number(id) },
      include: {
        items: { include: { product: true } },
        events: true,
        user: true,
        address: true,
      },
    });

    if (!order) return res.status(404).json({ message: "Order not found" });

    res.json(order);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const addOrderEvent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!Object.values(OrderEventStatus).includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const event = await prisma.orderEvent.create({
      data: {
        orderId: Number(id),
        status,
      },
    });

    res.status(201).json(event);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteOrder = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.order.delete({
      where: { id: Number(id) },
    });

    res.json({ message: "Order deleted" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
