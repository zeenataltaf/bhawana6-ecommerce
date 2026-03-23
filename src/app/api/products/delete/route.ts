import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { revalidatePath } from "next/cache";

export async function POST(req: Request) {

 const data = await req.formData();
 const id = data.get("id") as string;

 const product = await prisma.product.findUnique({
  where: { id },
 });

 if (product?.image) {

  const file = path.join(process.cwd(), "public", product.image);

  if (fs.existsSync(file)) fs.unlinkSync(file);
 }

 await prisma.product.delete({
  where: { id },
 });

 revalidatePath("/");

 return NextResponse.redirect(new URL("/admin/dashboard", req.url));
}
