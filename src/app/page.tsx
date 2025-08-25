import HeroSection from '@/components/home/Herosection';
import React from 'react';

export default function Page() {
  return (
    <div className="bg-[rgb(17,33,33)] min-h-screen text-white flex flex-col">
      <HeroSection />

      <div className="flex flex-col lg:flex-row justify-center items-center gap-10 px-6 py-10">
        <div className="max-w-lg text-center lg:text-left">
          <h2 className="text-4xl font-bold mb-4 text-yellow-400">Master DSA with Confidence 🚀</h2>
          <p className="text-gray-300 mb-6">
            Unlock the top interview questions from top-tier companies. Perfect for students and professionals preparing for their dream roles.
          </p>
          <a
            href="/companies"
            className="inline-block px-6 py-3 rounded-lg bg-yellow-500 text-black font-semibold hover:bg-yellow-400 transition duration-300"
          >
            Explore Companies
          </a>
        </div>

        <img
          src="/4877368.jpg"
          alt="DSA Preparation"
          className="w-full lg:w-2/5 rounded-xl shadow-xl object-cover"
        />
      </div>

    </div>
  );
}
