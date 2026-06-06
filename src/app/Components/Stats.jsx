import Image from 'next/image'
import React from 'react'
import users from "./../../../public/users.png"
import { Locate } from 'lucide-react'



function Stats() {
  return (
    <>
      <div className='flex flex-wrap items-center justify-center md:justify-between gap-10 px-15 md:px-25 mt-35'>
        <div className="flex items-center md:items-start flex-col gap-3">
          <div className='flex gap-3 items-center'>
            <Image
              src={users}
              width={0}
              height={0}
              alt=''
            />
            <span className='text-3xl md:text-start text-center font-semibold'>120k+</span>
          </div>
          <span className='text-zinc-600 md:text-start text-center max-w-70'>Our platform is a trusted choice for money transfers.</span>
        </div>


        <div className="flex flex-col items-center md:items-start gap-3">
          <div className='flex gap-3 items-center'>
            <img 
              src='https://img.icons8.com/?size=48&id=8ggStxqyboK5&format=png'
            />
            <span className='text-3xl font-semibold md:text-start text-center'>4.9</span>
          </div>
          <span className='text-zinc-600 max-w-70 md:text-start text-center'>Our platform is a trusted choice for money transfers.</span>
        </div>




        <div className="flex flex-col items-center md:items-start gap-3">
          <div className='flex gap-3 items-center'>
            <span className='text-green-400'><Locate size={35}/></span>
            <span className='text-3xl font-semibold md:text-start text-center'>89+</span>
          </div>
          <span className='text-zinc-600 max-w-70 md:text-start text-center'>Our platform is a trusted choice for money transfers.</span>
        </div>
      </div>
    </>
  )
}

export default Stats