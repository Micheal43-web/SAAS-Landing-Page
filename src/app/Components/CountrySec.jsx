import { Check } from 'lucide-react'
import React from 'react'
import BlackBtn from './BlackBtn'
import Image from 'next/image'
import country from "./../../../public/Country.png"

function CountrySec() {
  return (
    <>
      <div className='flex flex-col gap-2 xl:flex-row items-center justify-between mt-20 px-7 md:px-15'>
        <div className="flex items-center xl:items-start flex-col gap-7 md:max-w-110 ">
          <h1 className='text-4xl md:text-5xl text-center xl:text-start font-bold leading-12 md:leading-17'>Smooth and Easy International Transfers.</h1>
          <span className='text-zinc-600 text-center xl:text-start'>Our service is designed to connect the world, offering reilable and accessible financial solutions to everyone, everywhere.</span>

          <div className='flex flex-col  gap-3'>
            <div className='flex items-start gap-2'>
              <span className='rounded-full p-1 bg-gray-200'><Check size={18} /></span>
              <span>Track transfers with real-time notifications.</span>
            </div>
            <div className='flex items-start gap-2'>
              <span className='rounded-full p-1 bg-gray-200'><Check size={18} /></span>
              <span>Instant transictions, real-time updates.</span>
            </div>
          </div>

          <BlackBtn title={"Get Started"} />
        </div>

        <Image
          src={country}
          width={0}
          height={0}
          alt=''
          className='max-w-150 md:scale-100 scale-55'
        />
      </div>
    </>
  )
}

export default CountrySec