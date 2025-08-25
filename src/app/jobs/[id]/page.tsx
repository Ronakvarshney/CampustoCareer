"use client";
import axios from "axios";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  hr_name: string;
  opening_date: string;
  last_date: string;
  skills_required: string[];
  apply_link: string;
}

interface Category {
  id: string;
  title: string;
  positions: number;
  createdAt: string;
  updatedAt: string;
  jobs: Job[];
}

export default function Page() {
  const { id } = useParams();
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const[experience , setExperience] = useState<string>('')
  const[cv , setcv] = useState<File | null >(null);
  useEffect(() => {
    const fetchDetails = async () => {
      try {
        if (id) {
          const response = await axios.post("/api/fetchjobs", { id });
          if (response.data.success) {
            setCategory(response.data.list);
          }
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-white">
        Loading...
      </div>
    );
  }

  if (!category) {
    return (
      <div className="flex items-center justify-center h-screen text-white">
        No data found.
      </div>
    );
  }


  const submitHandler = async() => {
     if(!experience || !cv){
      alert("provide all credentials");
      return ;
     }

     const formdata = new FormData();
     formdata.append('experience' , experience);
     formdata.append('cv' , cv);
    
  }

  const handleFileChange = (e : React.ChangeEvent<HTMLInputElement>)=>{
   const file = e.target.files?.[0];
   if(file && file.type !== "application/pdf"){
    alert("only pdf file allowed");
    e.target.value = "" ;
    return ;
   }
   setcv(file);

  }

  return (
    <div className="bg-[rgb(17,33,33)]  min-h-screen text-white p-8">
      {/* Category Info */}
      <div className="mb-10 border-b border-gray-700 pb-6">
        <h1 className="text-4xl font-bold mb-2">{category.title}</h1>
        <p className="text-yellow-500">{category.positions} Open Positions</p>
        <p className="text-gray-400 text-sm">
          Created on: {new Date(category.createdAt).toLocaleDateString()}
        </p>
      </div>

      {/* Job List */}
      <h2 className="text-2xl font-semibold mb-6">Available Jobs</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {category.jobs.map((job) => (
          <div
            key={job.id}
            className="bg-gray-900 rounded-xl p-5 hover:bg-gray-800 transition-all shadow-lg flex flex-col justify-between"
          >
            <div>
              <h3 className="text-lg font-bold mb-2">{job.title}</h3>
              <p className="text-gray-300">{job.company}</p>
              <p className="text-gray-400 text-sm">{job.location}</p>
              <p className="mt-2">
                <span className="text-green-400">{job.type}</span> ·{" "}
                <span className="text-yellow-400">{job.salary}</span>
              </p>
              <p className="text-sm text-gray-500 mt-1">
                HR: {job.hr_name}
              </p>
              <p className="text-sm text-gray-400 mt-2">
                Opens: {new Date(job.opening_date).toLocaleDateString()} | Closes:{" "}
                {new Date(job.last_date).toLocaleDateString()}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {job.skills_required.map((skill, idx) => (
                  <span
                    key={idx}
                    className="bg-gray-700 text-xs px-2 py-1 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <Dialog>
              <DialogTrigger className="bg-blue-500 text-white px-4 py-2 my-10 rounded-lg">
                Apply Now
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Fill All Credentials Correct</DialogTitle>

                  <input
                    type="text"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="Experience"
                    className="mt-4 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="mt-4 w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-500 file:text-white hover:file:bg-blue-600 cursor-pointer"
                  />

                  <button
                    onClick={submitHandler}
                    className="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg"
                  >
                    Submit
                  </button>
                </DialogHeader>
              </DialogContent>
            </Dialog>

          </div>
        ))}
      </div>
    </div>
  );
}
