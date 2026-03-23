"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import React from "react";

export default function Login() {

 const router = useRouter();

 const [email, setEmail] = useState("");
 const [password, setPassword] = useState("");

 async function login(e: React.FormEvent<HTMLFormElement>) {

  e.preventDefault();

  const res = await fetch("/api/admin/login", {
   method: "POST",
   headers: {
    "Content-Type": "application/json",
   },
   body: JSON.stringify({ email, password }),
  });

  if (res.ok) {
   router.push("/admin/dashboard");
  }

 }

 return (

  <form
   onSubmit={login}
   className="p-10 space-y-4 max-w-md"
  >

   <div>
    <label htmlFor="email" className="block mb-1">
     Email
    </label>

    <input
     id="email"
     type="email"
     className="border p-2 w-full"
     onChange={(e) => setEmail(e.target.value)}
     required
    />
   </div>

   <div>
    <label htmlFor="password" className="block mb-1">
     Password
    </label>

    <input
     id="password"
     type="password"
     className="border p-2 w-full"
     onChange={(e) => setPassword(e.target.value)}
     required
    />
   </div>

   <button
    type="submit"
    className="bg-black text-white px-6 py-2"
   >
    Login
   </button>

  </form>

 );
}
