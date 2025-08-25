
"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "@/components/Sidebar";

export default function Page() {
  const [Roadmap, setRoadmap] = useState<any[]>([]);

  useEffect(() => {
    const fetchRoadmaps = async () => {
      try {
        const data = await axios.get("/api/admin/roadmaps");
        setRoadmap(data.data.roadmaps);
      } catch (error : any) {
        console.log(error.message);
      }
    };

    fetchRoadmaps();
  }, []);

  return (
    <div className="flex min-h-screen ">
      <div className="w-64 bg-gray-900 text-white">
        <Sidebar />
      </div>

      <div className="flex-1 py-10 px-6 bg-[rgb(17,33,33)]">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
          Roadmaps Overview
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
          {Roadmap?.map((r) => (
            <div
              key={r.id}
              className="bg-gray-950 text-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <h2 className="text-xl font-bold text-yellow-700 mb-2">
                {r.title}
              </h2>
              <p className="text-white text-sm mb-4">{r.description}</p>

              <div className="space-y-4">
                {r.stages?.map((st: any) => (
                  <div
                    key={st.id}
                    className="bg-gray-50 border rounded-md p-3 hover:bg-gray-100 transition"
                  >
                    <h4 className="text-lg font-semibold text-blue-500 mb-2">
                      {st.stage}
                    </h4>
                    <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                      {st.topics?.map((to: string, idx: number) => (
                        <li key={idx}>{to}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
