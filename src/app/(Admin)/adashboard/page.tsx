"use client";

import React from "react";
import Link from "next/link";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* ✅ Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col p-4">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 text-center">
          Admin Panel
        </h2>
        <nav className="space-y-3">
          <Link
            href="/admin/dashboard-overview"
            className="block w-full text-left px-4 py-2 rounded-md hover:bg-gray-800 transition"
          >
            Dashboard Overview
          </Link>
          <Link
            href="/placements"
            className="block w-full text-left px-4 py-2 rounded-md hover:bg-gray-800 transition"
          >
            Placements Portal
          </Link>
            <Link
            href="/admin/system-settings"
            className="block w-full text-left px-4 py-2 rounded-md hover:bg-gray-800 transition"
          >
            Delete Student ID
          </Link>
          <Link
            href="/admin/manage-roadmaps"
            className="block w-full text-left px-4 py-2 rounded-md hover:bg-gray-800 transition"
          >
            Manage Roadmaps
          </Link>
          <Link
            href="/admin/manage-resources"
            className="block w-full text-left px-4 py-2 rounded-md hover:bg-gray-800 transition"
          >
            Manage Resources
          </Link>
          <Link
            href="/admin/progress-reports"
            className="block w-full text-left px-4 py-2 rounded-md hover:bg-gray-800 transition"
          >
            Track Progress Reports
          </Link>

          <Link
            href="/admin/system-settings"
            className="block w-full text-left px-4 py-2 rounded-md hover:bg-gray-800 transition"
          >
            System Settings
          </Link>
        </nav>
      </aside>

      {/* ✅ Main Content */}
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Welcome, Admin!
        </h1>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
            <h2 className="text-gray-500 text-sm">Total Users</h2>
            <p className="text-2xl font-bold text-blue-600">1,250</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
            <h2 className="text-gray-500 text-sm">Pending Approvals</h2>
            <p className="text-2xl font-bold text-yellow-500">32</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
            <h2 className="text-gray-500 text-sm">Reports Reviewed</h2>
            <p className="text-2xl font-bold text-green-500">876</p>
          </div>
        </div>

        {/* Recent Activity Table */}
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="text-lg font-semibold text-gray-700 mb-3">
            Recent Activities
          </h2>
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-600 border-b">
                <th className="py-2">Task</th>
                <th className="py-2">Status</th>
                <th className="py-2">Date</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="border-b">
                <td className="py-2">Approved new user registration</td>
                <td className="py-2 text-green-600 font-medium">Completed</td>
                <td className="py-2">15 Jul 2025</td>
              </tr>
              <tr className="border-b">
                <td className="py-2">Reviewed roadmap updates</td>
                <td className="py-2 text-yellow-600 font-medium">Pending</td>
                <td className="py-2">14 Jul 2025</td>
              </tr>
              <tr>
                <td className="py-2">Resolved support ticket #456</td>
                <td className="py-2 text-green-600 font-medium">Completed</td>
                <td className="py-2">13 Jul 2025</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
