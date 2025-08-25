"use client";
import Link from "next/link";
import React from "react";

export default function Page() {
  return (
    <aside className="fixed top-20 left-0 h-screen w-64 bg-[#112121] text-white shadow-lg p-4">
      <nav className="space-y-4">
        <Link
          href="/dashboard"
          className="block px-4 py-2 rounded hover:bg-gray-800 transition"
        >
          Dashboard
        </Link>

        <Link
          href="/"
          className="block px-4 py-2 rounded hover:bg-gray-800 transition"
        >
          Home
        </Link>


        <Link
          href="/resources"
          className="block px-4 py-2 rounded hover:bg-gray-800 transition"
        >
          Resources
        </Link>

        <Link
          href="/quizs"
          className="block px-4 py-2 rounded hover:bg-gray-800 transition"
        >
          Quizzes
        </Link>

        <Link
          href="/progress/interview"
          className="block px-4 py-2 rounded hover:bg-gray-800 transition"
        >
            Interview With AI
        </Link>

        <Link
          href="/about"
          className="block px-4 py-2 rounded hover:bg-gray-800 transition"
        >
          About Us
        </Link>
      </nav>
    </aside>
  );
}
