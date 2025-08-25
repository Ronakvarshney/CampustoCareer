"use client";
import { companies } from '@/app/(data)/company';
import { useParams } from 'next/navigation';
import React from 'react';

const motivationQuotes = [
  "“Success is not final, failure is not fatal: It is the courage to continue that counts.” – Winston Churchill",
  "“The only way to do great work is to love what you do.” – Steve Jobs",
  "“Don’t watch the clock; do what it does. Keep going.” – Sam Levenson",
  "“You don’t have to be great to start, but you have to start to be great.” – Zig Ziglar",
  "“Opportunities don't happen. You create them.” – Chris Grosser",
];

export default function Page() {
  const { id } = useParams();
  const company = companies.find((m) => m.id.toString() === id);

  if (!company) {
    return (
      <div className='flex items-center justify-center min-h-screen bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] text-white'>
        <h1 className='text-3xl font-semibold'>Company not found</h1>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-[rgb(17,33,33)] text-white py-12 px-6 flex flex-col md:flex-row gap-8 justify-center items-start'>
      
      {/* Main Content */}
      <div className='max-w-4xl w-full bg-[#112121] shadow-2xl rounded-2xl p-10 border border-gray-700'>
        <div className='flex flex-col items-center'>
          <img
            src={company.logo}
            alt={`${company.company} logo`}
            className='w-44 h-28 mb-6 bg-white p-2 rounded-xl object-contain'
          />
          <h1 className='text-4xl font-bold mb-2'>{company.company}</h1>
          <p className='text-gray-400 text-lg mb-8'>Top 20 DSA Interview Questions</p>
        </div>

        <ol className='list-decimal space-y-4 pl-6'>
          {company.top_questions.map((question, index) => (
            <li
              key={index}
              className='bg-[#1a1a1a] hover:bg-[#222222] transition duration-300 p-4 rounded-lg border border-gray-600 shadow-sm'
            >
              {question}
            </li>
          ))}
        </ol>
      </div>

      {/* Side Quotes Section */}
      <div className='w-full md:w-96 bg-[#1c1f24] rounded-2xl p-6 shadow-xl border border-gray-700 flex flex-col items-start'>
        <h2 className='text-2xl font-semibold mb-4 border-b border-gray-500 pb-2'>✨ Motivation Corner</h2>
        <ul className='space-y-4 text-gray-300 text-sm'>
          {motivationQuotes.map((quote, i) => (
            <li key={i} className='bg-[#262c34] p-3 rounded-md border-l-4 border-cyan-500'>
              {quote}
            </li>
          ))}
        </ul>
        <img
          src="/OHPROH0.jpg"
          alt="Motivation"
          className='mt-6 rounded-lg object-cover w-full h-48 border border-gray-600'
        />
      </div>
    </div>
  );
}
