"use client";

import React from "react";
import Link from "next/link";
import { School, GraduationCap, Star, ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative py-40 px-4 max-w-5xl mx-auto text-center flex flex-col items-center justify-center text-white">

      <h1 className="text-6xl font-xs w-full">
        Confuse About Your Career Path ? </h1>
       <p className="text-xl font-bold  mt-2">Beyond Baics is here to change that</p>
      <p className="mt-4 max-w-2xl text-lg md:text-xl text-gray-200">
👉 "Track your progress, master the right skills, and land your dream jobs  all in one place."

      </p>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2 text-base md:text-lg text-gray-300 text-left sm:text-center">
        <li>✔ 1,500+ Engaging Video Lessons</li>
        <li>✔ 250+ Real Interview Questions</li>
        <li>✔ 25+ Comprehensive Guides</li>
        <li>✔ Lifetime Access & Certifications</li>
      </ul>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/courses"
          className="flex items-center justify-center font-semibold gap-2 hover:bg-green-600 bg-green-500/40 border-2 border-green-400/60 transition-all px-5 py-3 rounded-full"
        >
          <span>All Courses</span>
          <School className="hidden sm:block w-4 h-4" />
          <ArrowRight className="sm:hidden w-4 h-4" />
        </Link>

        <Link
          href="/dsa"
          className="flex items-center justify-center font-semibold gap-2 hover:bg-green-600 bg-green-500/40 border-2 border-green-400/60 transition-all px-5 py-3 rounded-full"
        >
          <span>DSA Sheet</span>
          <GraduationCap className="hidden sm:block w-4 h-4" />
          <ArrowRight className="sm:hidden w-4 h-4" />
        </Link>

        <Link
          href="/roadmaps"
          className="flex items-center justify-center font-semibold gap-2 hover:bg-green-600 bg-green-500/40 border-2 border-green-400/60 transition-all px-5 py-3 rounded-full"
        >
          <span>Roadmaps</span>
          <Star className="hidden sm:block w-4 h-4" />
          <ArrowRight className="sm:hidden w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
