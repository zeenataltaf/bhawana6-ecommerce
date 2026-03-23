"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-linear-to-r from-purple-600 to-pink-500 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        <h1 className="text-2xl font-bold tracking-wide">
          🛍 MyStore
        </h1>

        <div className="space-x-6 text-lg">
          <Link href="/" className="hover:text-yellow-300 transition">
            Home
          </Link>

          <Link href="/admin/login" className="hover:text-yellow-300 transition">
            login
          </Link>

          <Link href="/contact" className="hover:text-yellow-300 transition">
            Contact
          </Link>
          
        </div>
      </div>
    </nav>
  );
}