"use client";

import React from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session, status } = useSession();

  return (
    <nav className="bg-[rgb(17,33,33)] text-white px-6 py-4 flex justify-between items-center shadow-md">
      <Link href="/" className="text-2xl font-bold text-blue-400">
        Campus<span className="text-white">2Career</span>
      </Link>

      <div className="hidden md:flex space-x-6 text-sm font-medium text-white">
        <Link href="/" className="hover:bg-white p-2 rounded-lg hover:text-black transition">
          Home
        </Link>
        <Link href="/roadmaps" className="hover:bg-white p-2 rounded-lg hover:text-black transition transition">
          Roadmaps
        </Link>
        <Link href="/resources" className="hover:bg-white p-2 rounded-lg hover:text-black transition transition">
          Resources
        </Link>
        <Link href="/placements" className="hover:bg-white p-2 rounded-lg hover:text-black transition transition">
          Placements Portal
        </Link>
         <Link href="/careerpath" className="hover:bg-white p-2 rounded-lg hover:text-black transition transition">
          Career Path
        </Link>
        
        <Link href="/progress" className="hover:bg-white p-2 rounded-lg hover:text-black transition transition">
         Track Progress
        </Link>
        <Link href="/jobs" className="hover:bg-white p-2 rounded-lg hover:text-black transition transition">
         Search Jobs/Internships
        </Link>
        
      </div>

      <div className="flex items-center space-x-4">
        {status === "loading" ? (
          <span className="text-gray-400">Loading...</span>
        ) : session ? (
          <>
            <span className="font-semibold">
                <Link href={session?.user?.role == "student" ? "/sdashboard" : "adashboard"}>
              Hi, {session.user?.name?.split(" ")[0] || "User"}
              </Link>
            </span>
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              href="/login"
              className="px-3 py-1 border border-gray-400 rounded hover:bg-gray-800 transition text-sm"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm transition"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
