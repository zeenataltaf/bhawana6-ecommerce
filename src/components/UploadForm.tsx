"use client";

import React from "react";

export default function UploadForm() {
 return (
  <form
   action="/api/products/add"
   method="POST"
   encType="multipart/form-data"
   className="space-y-4 bg-white p-6 rounded-lg shadow max-w-md"
  >

   <h2 className="text-xl font-semibold">
    Add Product
   </h2>

   {/* Name */}
   <div>
    <label htmlFor="name" className="block font-medium mb-1">
     Product Name
    </label>

    <input
     id="name"
     name="name"
     type="text"
     className="border p-2 w-full rounded"
     required
    />
   </div>

   {/* Description */}
   <div>
    <label htmlFor="description" className="block font-medium mb-1">
     Description
    </label>

    <input
     id="description"
     name="description"
     type="text"
     className="border p-2 w-full rounded"
     required
    />
   </div>

   {/* Price */}
   <div>
    <label htmlFor="price" className="block font-medium mb-1">
     Price
    </label>

    <input
     id="price"
     name="price"
     type="number"
     step="0.01"
     className="border p-2 w-full rounded"
     required
    />
   </div>

   {/* Image */}
   <div>
    <label htmlFor="image" className="block font-medium mb-1">
     Product Image
    </label>

    <input
     id="image"
     name="image"
     type="file"
     accept="image/*"
     className="border p-2 w-full rounded"
     required
    />
   </div>

   {/* Submit */}
   <button
    type="submit"
    className="bg-black text-white px-6 py-2 rounded w-full hover:opacity-90"
   >
    Upload Product
   </button>

  </form>
 );
}

