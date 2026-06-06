import { Check } from 'lucide-react'
import React from 'react'
import BlackBtn from './BlackBtn'

function FeaturesSec() {
  return (
    <>
      <div className='flex flex-col-reverse gap-2 xl:flex-row items-center justify-between  px-7 md:px-15 mt-20'>
        <div className="scale-55 md:scale-100 flex flex-col gap-5 rounded-3xl bg-gray-200 p-10 min-w-150">

          <div className="flex items-center justify-between bg-white shadow-md p-5 rounded-3xl">
            <div className='flex items-center gap-4'>
              <img
                src='https://img.icons8.com/?size=64&id=9n9T1RADre52&format=png'
                className='p-2 h-10 rounded-xl bg-gray-200'
              />
              <div className='flex flex-col'>
                <span>Amazon</span>
                <span className='text-sm text-zinc-600'>Online Shopping</span>
              </div>
            </div>

            <span className='font-semibold'>-$150.00</span>
          </div>

          <div className="flex items-center justify-between bg-white shadow-md p-5 rounded-3xl">
            <div className='flex items-center gap-4'>
              <img
                src='https://img.icons8.com/?size=50&id=33779&format=png'
                className='p-2 h-10 rounded-xl bg-gray-200'
              />
              <div className='flex flex-col'>
                <span>Uber</span>
                <span className='text-sm text-zinc-600'>Taxi Services</span>
              </div>
            </div>

            <span className='font-semibold'>-$55.00</span>
          </div>

          <div className="flex items-center justify-between bg-white shadow-md p-5 rounded-3xl">
            <div className='flex items-center gap-4'>
              <img
                src='https://img.icons8.com/?size=50&id=34525&format=png'
                className='p-2 h-10 rounded-xl bg-gray-200'
              />
              <div className='flex flex-col'>
                <span>Paypal</span>
                <span className='text-sm text-zinc-600'>Money Transfer</span>
              </div>
            </div>

            <span className='font-semibold'>-$320.00</span>
          </div>

        </div>

        <div className="flex items-center xl:items-start flex-col gap-7 max-w-130 ">
          <h1 className='text-3xl text-center xl:text-start md:text-5xl font-bold leading-12 md:leading-17'>Transforming Transictions, One Click at Time</h1>
          <span className='text-zinc-600 text-center xl:text-start'>Our service is designed to connect the world, offering reilable and accessible financial solutions to everyone, everywhere.</span>

          <div className='flex flex-col gap-3'>
            <div className='flex items-start gap-2 '>
              <span className='rounded-full p-1 bg-gray-200'><Check size={18}/></span>
              <span>Track transfers with real-time notifications.</span>
            </div>
            <div className='flex items-start gap-2 '>
              <span className='rounded-full p-1 bg-gray-200'><Check size={18}/></span>
              <span>Instant transictions, real-time updates.</span>
            </div>
          </div>

          <BlackBtn title={"Get Started"}/>
        </div>

      </div>
    </>
  )
}

export default FeaturesSec