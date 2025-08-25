"use client";

import { FormSchema } from "@/(interfaces)";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "sonner";

export default function Page() {
  const [form, setForm] = useState<FormSchema>({
    email: "",
    password: "",
    role: "",
  });
  const router = useRouter();

  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await signIn("credentials", { email: form.email, password: form.password, role: form.role, redirect: false });
    if (res?.error) {
      toast.error(res.error?.message);
    }
    else {
      toast.success(
        <div className="font-bold text-xs text-green-800">
          Logged In successfully!
        </div>)
      router.push("/");
    }
  };

  return (
    <div className="flex items-center bg-[rgb(17,33,33)] justify-center min-h-screen ">
      <div className="bg-gray-950 shadow-lg rounded-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-orange-400 mb-6">
          Login to <span className="text-blue-400">Campus2Career</span>
        </h1>

        <form onSubmit={submitHandler} className="space-y-5">
          <div>
            <label className="block text-orange-300 font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Enter your email"
              className="w-full px-4 py-2 text-white border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-orange-300 font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Enter your password"
              className="w-full px-4 py-2 text-white border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-orange-300 font-medium mb-1">
              Select Role
            </label>
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="w-full px-4 py-2 border text-white rounded-md bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Role</option>
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div className="text-white w-full items-center justify-center flex">----------or-----------</div>
          <div>
            <button className="w-full bg-gray-900 hover:bg-pink-700 my-1 text-white py-1 rounded-lg font-semibold transition duration-200"
              onClick={() => signIn("google")}>Login With Google</button>
          </div>
           <div>
            <button className="w-full bg-gray-900 hover:bg-pink-700 text-white py-1 rounded-lg font-semibold transition duration-200"
              onClick={() => signIn("linkedin")}>Login With Linkedin</button>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
