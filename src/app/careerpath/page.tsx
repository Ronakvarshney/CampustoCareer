import Sidebar from '@/components/Sidebar'
import React from 'react'

export default function Page() {
  return (
    <div className='bg-[rgb(17,33,33)] text-white min-h-screen flex justify-center'>
        <div>
            <Sidebar/>
        </div>
        <div className='flex flex-col items-center ml-10'>
            <h1 className='text-8xl font-xs mt-15'>Career Paths</h1>
            <p className='text-gray-500 mt-2 text-2xl font-xs'>Discover Your Perfect Career Path</p>
        </div>
    </div>
  )
}
