"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { Home, Settings, LogOut } from "lucide-react";
import Sidebar from "@/components/Sidebar";

export default function Page() {
  const { data: session, status } = useSession();
  const router = useRouter();



  return (
    <div className="flex min-h-screen bg-[rgb(17,33,33)]">
      <Sidebar />

      <div className="flex-1 flex flex-col items-center p-3 mt-10 text-white">
        <h2 className="text-6xl font-bold text-green-300">Roadmaps</h2>
        <p className="mt-2 font-xs text-xl text-gray-400">Follow guided learning paths</p>
        <p className="mt-1 font-xs text-xl text-gray-400">that help you explore topics, gain relevant skills</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6 w-full max-w-4xl">
          {["Full Stack Developer", "Python Developer", "Data Analyst", "Data Scientist", "Devops" , "DSA"].map((title, index) => (
            <div onClick={()=> router.push(`/roadmaps/${title.replace(/\s+/g, "")}`)}
              key={index}
              className="bg-green-900/30 cursor-pointer text-white px-8 py-6 rounded-xl shadow-lg flex items-center justify-center text-xl font-semibold min-w-[250px] h-[120px]"
            >
              {title}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
