"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { resources } from "../page";

export default function ResourcePage() {
  const params = useParams();
  const id = Number(params.template);
  const resource = resources.find((r) => r.id === id);

  if (!resource) {
    return <div className="text-center p-10">Resource not found!</div>;
  }

  return (
    <div className="min-h-screen bg-[rgb(17,33,33)] py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/resources"
            className="inline-flex items-center text-yellow-400 hover:text-yellow-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Resources
          </Link>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-8 text-white">
            <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-4">
              {resource.icon}
            </div>
            <h1 className="text-3xl font-bold">{resource.title}</h1>
            <p className="mt-2 text-white">{resource.content}</p>
          </div>

          <div className="p-8 bg-gray-800">
            <div className="mb-8 ">
              <h2 className="text-xl font-semibold text-white text-gray-900 dark:text-white mb-4">
                What&apos;s Included
              </h2>
              <ul className="space-y-2">
                {resource.whatsIncluded.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    <span className="text-yellow-600 dark:text-gray-300">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-semibold text-white dark:text-white mb-4">
                How to Use
              </h2>
              <ul className="space-y-2">
                {resource.howToUse.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    <span className="text-yellow-600 dark:text-gray-300">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12 text-center">
              <Link
                href="#"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                <Download className="w-5 h-5 mr-2" />
                Download {resource.title}
              </Link>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Free download. No email required.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
