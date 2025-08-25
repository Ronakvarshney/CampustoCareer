"use client"
import axios from 'axios';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { jobs } from '../../../types/type';

export default function Page() {

  useEffect(()=>{
     const fetchdata = async()=>{
      try{
        const response = await axios.get("/api/fetchjobs");
        console.log(response.data)
        if(response.data.success){
          setCategories(response.data.jobs);
        }
      }
      catch(error : unknown){
        console.log(error);
      }
     }

     fetchdata()
  },[])

  const [categories , setCategories] = useState<jobs[]>([])
 
  return (
    <div className="bg-[rgb(17,33,33)] min-h-screen text-white">
      <div className="flex flex-col md:flex-row items-center gap-10 justify-center h-auto md:h-96  text-black px-5 py-10">
        <div className="md:w-1/2 text-center md:text-left ml-20">
          <h1 className="font-Manrope text-3xl text-white md:text-4xl font-semibold leading-snug">
            Find Jobs that Suit <br className="hidden md:block" />
            Your Skills and Interest
          </h1>

          <form className="mt-6">
            <input
              type="text"
              placeholder="Paste Links to check Genuinecity of Posts"
              className="text-black px-4 py-2 rounded-md w-full max-w-md bg-white shadow-md"
            />
            <button className='bg-blue-500 text-white font-Manrope font-semibold rounded-lg ml-2 p-2'>
              Check Genuiness
            </button>
          </form>
        </div>

        <div className="md:w-3/4 mt-5 md:mt-0">
          <img src="/Illustration.png" alt="Illustration" className="w-full max-w-md mx-auto" />
        </div>
      </div>



      <section className="max-w-6xl mx-auto py-14 px-4 ">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-semibold text-yellow-800">Popular category</h2>
          <button className="text-blue-500 font-medium flex items-center gap-2 hover:underline">
            View All →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <Link href={`jobs/${cat?.id}`}
              key={index}
              className="flex items-center bg-gray-900  hover:bg-white hover:text-black text-white gap-4 p-5 rounded-2xl transition-all cursor-pointer"
            >
              <div>
                <h3 className=" font-medium">{cat.title}</h3>
                <p className="text-yellow-600 text-sm">{cat.positions} Open position</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <div className=" text-white">
        <div className="flex items-center justify-center py-8">
          <h1 className="text-3xl font-Manrope font-semibold">
            How It Works
          </h1>
        </div>

        <div className="w-full">
          <img
            src="/Process.png"
            alt="How it works process"
            className="mx-auto py-3 w-full text-white max-w-5xl"
          />
        </div>
      </div>


    </div>
  );
}
