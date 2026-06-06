import Image from 'next/image'
import React from 'react'
import heroImg from "./../../../public/heroImg.png"
import { ShieldCheck } from 'lucide-react'
import GreenBtn from './GreenBtn'
import BlueBtn from './BlueBtn'




function HeroSec() {
  return (
    <>
    
      <div className='min-h-screen gap-5 flex mx-3 mt-20  items-center justify-center flex-col'>
        
        <div className='flex rounded-full items-center gap-2 p-1 pr-2 bg-gray-600'>
          <span className='p-1 rounded-full bg-white'><ShieldCheck /></span>
          <span className='text-sm'>Smart Finance, Smart Living</span>
        </div>

        <h1 className='text-4xl leading-14 md:leading-16 md:text-6xl font-bold max-w-220 text-center'>
          Revolutionizing Finance for a Better Tommorow, Today
        </h1>
        <span className='max-w-130 text-center'>
          Fintech services leverage technology to enhance Financial proccesses, offering innovative solutions for banking
        </span>

        <div className='flex items-center mb-26 gap-2'>
          <GreenBtn title={"Get Started"}/>
          <BlueBtn title={"Request a demo"}/>
        </div>

        <Image 
          src={heroImg}
          width={0}
          height={0}
          alt=''
          className='max-w-200 max-h-200 scale-75 md:scale-100'
        />
      </div>
    </>
  )
}

export default HeroSec