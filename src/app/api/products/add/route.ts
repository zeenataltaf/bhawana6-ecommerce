import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { revalidatePath } from "next/cache";

export async function POST(req: Request) {

 const data = await req.formData();

 const name = data.get("name") as string;
 const description = data.get("description") as string;
 const price = Number(data.get("price"));
 const image = data.get("image") as File;

 const bytes = await image.arrayBuffer();
 const buffer = Buffer.from(bytes);

 const uploadDir = path.join(process.cwd(), "public/uploads");

 if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
 }

 const filePath = `/uploads/${image.name}`;

 fs.writeFileSync(
  path.join(uploadDir, image.name),
  buffer
 );

 await prisma.product.create({
  data: {
   name,
   description,
   price,
   image: filePath,
  },
 });

 revalidatePath("/");

 return NextResponse.redirect(new URL("/admin/dashboard", req.url));
}
