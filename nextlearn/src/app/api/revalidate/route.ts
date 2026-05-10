import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { REVALIDATE_SECRET } from "@/lib/constants";

export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");
  const path = request.nextUrl.searchParams.get("path") ?? "/";

  if (REVALIDATE_SECRET && secret !== REVALIDATE_SECRET) {
    return NextResponse.json({ message: "Invalid revalidation secret" }, { status: 401 });
  }

  revalidatePath(path);

  return NextResponse.json({
    revalidated: true,
    path,
    now: new Date().toISOString(),
  });
}
