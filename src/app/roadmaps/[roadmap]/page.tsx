"use client";
import Sidebar from "@/components/Sidebar";
import axios from "axios";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function Page() {
  const [roadmap, setRoadmap] = useState(null);
  const { roadmap: roadmapTitle } = useParams();

  useEffect(() => {
    const fetchRoadmap = async () => {
      try {
        const res = await axios.post("/api/admin/roadmaps/single_roadmap", {
          title: roadmapTitle,
        });
        console.log(res.data);
        if (res.data.success) {
          setRoadmap(res.data.roadmap);
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchRoadmap();
  }, []);

  return (
    <div >
      <div className="min-h-screen flex items-center justify-center   bg-[rgb(17,33,33)] relative">
        <div className="absolute left-1/2 top-30 bottom-15 w-1 bg-gradient-to-b from-blue-400 via-purple-500 to-pink-500 animate-pulse z-0"></div>

        {roadmap && (
          <div className="z-10 w-full max-w-4xl px-4 ">
            <h1 className="text-3xl text-center text-yellow-600 font-bold mb-2 text-gray-800">
              {roadmap.title}
            </h1>
            <p className="text-center mb-10 text-yellow-400 text-gray-600">
              {roadmap.description}
            </p>

            {roadmap.stages?.map((stage, index) => (
              <div
                key={stage.id}
                className={`relative mb-10 w-full md:w-1/2 ${index % 2 === 0 ? "ml-auto text-right pr-6" : "mr-auto text-left pl-6"
                  }`}
              >
                <div className="bg-green-900/30 text-white p-4 rounded-lg shadow-lg border">
                  <h2 className="text-xl font-semibold mb-2">{stage.stage}</h2>
                  <ul className="list-disc pl-5 font-xs text-yellow-700">
                    {stage.topics.map((topic, i) => (
                      <li key={i}>{topic}</li>
                    ))}
                  </ul>
                </div>
                {/* Timeline Dot */}
                <div className="w-4 h-4 bg-blue-500 rounded-full absolute top-1/2 transform -translate-y-1/2 -left-2 md:-left-6"></div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>

  );
}
