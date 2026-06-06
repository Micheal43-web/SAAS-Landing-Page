import Image from 'next/image'
import React from 'react'
import Logo from "./../../../public/Logo Black.png"
import { Mail } from 'lucide-react'
import BlackBtn from './BlackBtn'



function Footer() {
  return (
    <>
      <div className='bg-gray-100 flex flex-col items-center justify-center gap-5 mt-30 p-10 md:p-20 pb-10'>
        <div className='flex items-center gap-4 mb-7'>
          <Image 
            src={Logo}
            width={0}
            height={0}
            alt=''

          />
          <span className='font-bold text-3xl'>Investo</span>
        </div>


        <span className='text-zinc-600 text-center max-w-90'>Join our newsletter to stay up to date on features and releases.</span>

        <div className='flex gap-3 scale-75 md:scale-100 p-2 rounded-full bg-white'>
          <span className='p-3 bg-gray-100 rounded-full'>
            <Mail />
          </span>
          <input type="text" placeholder='Enter your email' className='outline-none border-none '/>
          <BlackBtn title={"Subscripe"}/>
        </div>
        <span className='text-xs text-center text-zinc-600'>By subscriping you agree with our <span className='text-black font-semibold'>Privacy Policy</span></span>



        


        <span className='text-center mt-20'>Copyright © 2026 Investo. All Rights Reserved.</span>
      </div>
    </>
  )
}

export default Footer