"use client";
import { companies } from "@/app/(data)/company";
import Sidebar from "@/components/Sidebar";
import { useRouter } from "next/navigation";
import React from "react";

export default function Page() {
  const router = useRouter();
  return (
    <div className="bg-[rgb(17,33,33)] text-white min-h-screen flex justify-center">
      <div>
        <Sidebar />
      </div>

      <div className="flex flex-col items-center ml-10">
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mt-20 text-center">
          Companies Wise Questions
        </h1>
        <p className="text-gray-400 mt-4 text-xl sm:text-2xl text-center">
          Get the Previous Year Questions of ALL Companies
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-4">
          {companies.map((com, id) => (
            <div
              onClick={() => router.push(`/resources/companies/${id+1}`)}
              key={id}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 flex flex-col items-center gap-5 shadow-md hover:shadow-2xl hover:scale-105 transform transition-all duration-300 cursor-pointer"
            >
              <div className="bg-white rounded-md overflow-hidden p-2 w-full h-32 flex justify-center items-center hover:brightness-110 transition duration-300">
                <img
                  src={com.logo}
                  alt={`${com.company} logo`}
                  className="w-56 h-full object-contain"
                />
              </div>
              <h2 className="text-2xl font-semibold text-center">{com.company}</h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
