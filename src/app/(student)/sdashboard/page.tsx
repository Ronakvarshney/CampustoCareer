"use client";

import { useSession } from "next-auth/react";
import React from "react";
import { Target, Trophy, BarChart3, ListTodo, BookOpen, Home, Settings, LogOut } from "lucide-react";

export default function StudentDashboard() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <div className="text-gray-500">Loading...</div>;
  }

  if (!session) {
    return <div className="text-red-500">You are not logged in!</div>;
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-5 flex flex-col gap-6 shadow-lg">
        <h2 className="text-2xl font-bold text-center text-blue-400">Dashboard</h2>
        <nav className="flex flex-col gap-4">
          <button className="flex items-center gap-3 hover:bg-gray-800 p-2 rounded-lg">
            <Home className="text-blue-400" /> Home
          </button>
          <button className="flex items-center gap-3 hover:bg-gray-800 p-2 rounded-lg">
            <BarChart3 className="text-green-400" /> Progress
          </button>
          <button className="flex items-center gap-3 hover:bg-gray-800 p-2 rounded-lg">
            <Trophy className="text-yellow-400" /> Achievements
          </button>
          <button className="flex items-center gap-3 hover:bg-gray-800 p-2 rounded-lg">
            <Target className="text-red-400" /> Goals
          </button>
          <button className="flex items-center gap-3 hover:bg-gray-800 p-2 rounded-lg">
            <Settings className="text-purple-400" /> Settings
          </button>
          <button className="flex items-center gap-3 mt-auto hover:bg-red-700 p-2 rounded-lg">
            <LogOut className="text-red-400" /> Logout
          </button>
        </nav>
      </aside>

      {/* Main Dashboard */}
      <main className="flex-1 max-w-6xl mx-auto my-10 px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Welcome Section */}
        <div className="col-span-1 md:col-span-2 lg:col-span-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl p-5 shadow-lg">
          <h2 className="text-2xl font-bold">Welcome, {session.user?.name || "Student"} 👋</h2>
          <p className="text-lg">Track your progress, set goals, and keep practicing consistently!</p>
        </div>

        {/* Daily Practice Progress */}
        <div className="bg-white rounded-xl p-4 shadow-md">
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="text-blue-600" />
            <h3 className="font-semibold">Daily Practice Progress</h3>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div className="bg-blue-600 h-3 rounded-full" style={{ width: "65%" }}></div>
          </div>
          <p className="mt-2 text-sm text-gray-600">65% of today’s practice goal completed</p>
        </div>

        {/* LeetCode Profile */}
        <div className="bg-white rounded-xl p-4 shadow-md">
          <div className="flex items-center gap-2 mb-2">
            <Trophy className="text-yellow-500" />
            <h3 className="font-semibold">LeetCode Achievements</h3>
          </div>
          <p className="text-gray-700 font-semibold text-lg">1520 Points</p>
          <p className="text-sm text-gray-600">Top 15% in global ranking</p>
        </div>

        {/* Personal Quiz Achievements */}
        <div className="bg-white rounded-xl p-4 shadow-md">
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="text-purple-600" />
            <h3 className="font-semibold">Quiz Achievements</h3>
          </div>
          <ul className="list-disc list-inside text-gray-700">
            <li>Data Structures: 85% Avg Score</li>
            <li>Algorithms: 78% Avg Score</li>
            <li>System Design: 90% Avg Score</li>
          </ul>
        </div>

        {/* Goal Setting */}
        <div className="col-span-1 md:col-span-2 bg-white rounded-xl p-4 shadow-md">
          <div className="flex items-center gap-2 mb-2">
            <Target className="text-red-600" />
            <h3 className="font-semibold">Set Your Goals</h3>
          </div>
          <p className="text-sm text-gray-600 mb-3">Define your weekly or monthly goals to stay focused and motivated.</p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">+ Add New Goal</button>
        </div>

        {/* To-Do List for Today */}
        <div className="bg-white rounded-xl p-4 shadow-md">
          <div className="flex items-center gap-2 mb-2">
            <ListTodo className="text-green-600" />
            <h3 className="font-semibold">Today’s To-Do</h3>
          </div>
          <ul className="list-disc list-inside text-gray-700">
            <li>Complete 3 LeetCode Hard Problems</li>
            <li>Revise Dynamic Programming</li>
            <li>Take Mock Quiz: Graphs</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
