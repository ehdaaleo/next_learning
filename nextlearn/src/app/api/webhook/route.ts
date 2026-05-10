import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => ({}));
  const productId = payload?.productId;

  revalidatePath("/");

  if (productId) {
    revalidatePath(`/products/${productId}`);
  }

  return NextResponse.json({
    received: true,
    revalidated: productId ? ["/", `/products/${productId}`] : ["/"],
  });
}
