import { prisma } from "@/lib/prisma";
import UploadForm from "@/components/UploadForm";

export default async function Dashboard() {
const products: Awaited<ReturnType<typeof prisma.product.findMany>> =
    await prisma.product.findMany();

 return (
  <div className="p-10 max-w-4xl mx-auto">

   <h1 className="text-3xl font-bold mb-8">
    Admin Dashboard
   </h1>

   {/* Upload Form Component */}
   <UploadForm />

   {/* Product List */}
   <div className="mt-12">

    <h2 className="text-xl font-semibold mb-4">
     Existing Products
    </h2>

    <div className="space-y-3">

     {products.map((p: typeof products[number]) => (

      <form
       key={p.id}
       action="/api/products/delete"
       method="POST"
       className="flex justify-between items-center border p-4 rounded-lg shadow-sm"
      >

       {/* Product Info */}
       <div>
        <p className="font-semibold">{p.name}</p>
        <p className="text-sm text-gray-500">
         ${p.price}
        </p>
       </div>

       {/* Hidden ID */}
       <input
        type="hidden"
        name="id"
        value={p.id}
       />

       {/* Delete Button */}
       <button
        type="submit"
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded"
       >
        Delete
       </button>

      </form>

     ))}

    </div>

   </div>

  </div>
 );
}