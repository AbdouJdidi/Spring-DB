import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(request) {
  const { customerName, customerPhone, items } = await request.json();

  if (!customerName || !customerPhone || !items?.length) {
    return NextResponse.json(
      { error: "Name, phone, and at least one item are required." },
      { status: 400 }
    );
  }

  // Confirm the submitted products actually exist — no pricing involved,
  // that's negotiated directly once the owner is in touch.
  const productIds = items.map((i) => i.productId);
  const validProducts = await prisma.product.findMany({
    where: { id: { in: productIds } },
    select: { id: true },
  });
  const validIds = new Set(validProducts.map((p) => p.id));

  const orderItemsData = items
    .filter((i) => validIds.has(i.productId))
    .map((i) => ({ productId: i.productId, quantity: i.quantity }));

  if (orderItemsData.length === 0) {
    return NextResponse.json(
      { error: "None of the submitted items were found." },
      { status: 400 }
    );
  }

  const order = await prisma.order.create({
    data: {
      customerName,
      customerPhone,
      items: { create: orderItemsData },
    },
    include: { items: { include: { product: true } } },
  });

  return NextResponse.json({ ok: true, order });
}