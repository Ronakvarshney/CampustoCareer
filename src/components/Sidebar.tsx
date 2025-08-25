"use client";
import Link from "next/link";
import React, { useReducer, useState } from "react";

export default function Sidebar() {
  const initialState = { resources: false, roadmaps: false };

  function reducer(state, action) {
    switch (action.type) {
      case "roadmaps":
        return { ...state, roadmaps: !state.roadmaps };
      case "resources":
        return { ...state, resources: !state.resources };
      default:
        return state;
    }
  }

  const [open, setOpen] = useState(true); // default to open for better dev experience
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <aside
      className={`fixed top-0 left-0 h-screen z-50 transition-all duration-300 bg-[#112121] text-white shadow-lg ${
        open ? "w-64" : "w-20"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-800">
        {open && (
          <h2 className="text-xl font-bold text-blue-400">Campus2Career</h2>
        )}
        <button
          onClick={() => setOpen(!open)}
          className="ml-auto text-white hover:text-blue-400 text-2xl transition"
        >
          ☰
        </button>
      </div>

      {/* Navigation */}
      <nav className="mt-4 space-y-2 px-2">
        {/* Account Section */}
        {open && (
          <h2 className="text-xs font-bold uppercase text-gray-400 mb-1">
            Access Your Account
          </h2>
        )}
        <Link
          href="/dashboard"
          className="flex items-center px-4 py-2 rounded-md hover:bg-gray-800 transition"
        >
          <span className={`${!open && "hidden"} ml-1`}>Dashboard</span>
        </Link>

        {/* Explore Section */}
        {open && (
          <h2 className="text-xs font-bold uppercase text-gray-400 mb-1 mt-4">
            Explore More
          </h2>
        )}

        <Link
          href="/"
          className="flex items-center px-4 py-2 rounded-md hover:bg-gray-800 transition"
        >
          <span className={`${!open && "hidden"} ml-1`}>Home</span>
        </Link>

        {/* Roadmaps */}
        <button
          onClick={() => dispatch({ type: "roadmaps" })}
          className="flex items-center w-full px-4 py-2 rounded-md hover:bg-gray-800 transition text-left"
        >
          <span className={`${!open && "hidden"} ml-1`}>Roadmaps</span>
        </button>
        {open && state.roadmaps && (
          <div className="ml-6 mt-1 flex flex-col gap-1 text-sm text-gray-300 gap-3">
            <Link href="/roadmaps/allroadmaps" className="hover:text-blue-400">
              All Roadmaps
            </Link>
            <Link href="/roadmaps" className="hover:text-blue-400">
              CategoryWise Roadmaps
            </Link>
          </div>
        )}

        {/* Resources */}
        <button
          onClick={() => dispatch({ type: "resources" })}
          className="flex items-center w-full px-4 py-2 rounded-md hover:bg-gray-800 transition text-left"
        >
          <span className={`${!open && "hidden"} ml-1`}>Resources</span>
        </button>
        {open && state.resources && (
          <div className="ml-6 mt-1 flex flex-col gap-1 text-sm text-gray-300 gap-3">
            <Link href="/resources/templates" className="hover:text-blue-400">
              Templates
            </Link>
            <Link href="/resources/companies" className="hover:text-blue-400">
              Companies
            </Link>
        
          </div>
        )}

        {/* Other Links */}
        <Link
          href="/quizs"
          className="flex items-center px-4 py-2 rounded-md hover:bg-gray-800 transition"
        >
          <span className={`${!open && "hidden"} ml-1`}>Quizzes</span>
        </Link>
        <Link
          href="/personal-tracking"
          className="flex items-center px-4 py-2 rounded-md hover:bg-gray-800 transition"
        >
          <span className={`${!open && "hidden"} ml-1`}>Personal Tracking</span>
        </Link>
        <Link
          href="/about"
          className="flex items-center px-4 py-2 rounded-md hover:bg-gray-800 transition"
        >
          <span className={`${!open && "hidden"} ml-1`}>About Us</span>
        </Link>
      </nav>
    </aside>
  );
}
