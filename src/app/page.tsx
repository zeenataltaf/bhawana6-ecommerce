import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";

export default async function Home() {
   const products = await prisma.product.findMany();
  return (
    <>
      {/* HERO SECTION */}
      <section className="bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 text-white py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">
          Welcome to MyStore 🛍
        </h1>
        <p className="text-lg mb-6">
          Discover the best products at unbeatable prices
        </p>
        <button className="bg-white text-purple-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-200 transition">
          Shop Now
        </button>
      </section>

      {/* PRODUCTS */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Latest Products
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((p: typeof products[number]) => (
            <ProductCard key={p.id} {...p} />
          ))}
        </div>
      </main>
    </>
  );
}