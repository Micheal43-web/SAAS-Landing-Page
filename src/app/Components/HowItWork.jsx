import Image from 'next/image'
import React from 'react'
import img from "./../../../public/FAQ'S-img.png"
import { Banknote, Headset, Landmark, Locate } from 'lucide-react'



function HowItWork() {

  const howArr = [
    {icon: <Landmark /> , title: "First of all create an account", desc: "Creating your account using your email address or social media profile. Quick and straightforward registration proccess." },
    {icon: <Locate /> , title: "Tracking Transictions in Real-Time", desc: "Creating your account using your email address or social media profile. Quick and straightforward registration proccess." },
    {icon: <Headset /> , title: "Access 24/7 Customer Support", desc: "Creating your account using your email address or social media profile. Quick and straightforward registration proccess." },
  ]


  return (
    <>
      <div className='px-7  lg:px-15 flex gap-5 flex-col lg:flex-row items-center justify-between mt-25'>
        <div className='flex items-center lg:items-start flex-col gap-3'>
          <h1 className='text-4xl md:text-5xl text-center md:text-start font-bold max-w-130 leading-17'>Let's Start Sending Your Money</h1>
          <span className='max-w-130 text-center md:text-start text-zinc-600 mb-10'>
            integrating advanced technologies, fintect reshapes the financial landscape, making it more user-friendly and adaptive to modern needs.
          </span>

          <div className="flex flex-col gap-10">
            {
              howArr.map((item,index) => {
                return(
                  
                    <div key={index} className='flex items-start justify-between gap-7'>
                      <span className='p-4 rounded-2xl bg-gray-200'>{item.icon}</span>
                      <div className='flex flex-col gap-8'>
                        <h1 className='text-2xl md:text-3xl font-semibold'>{item.title}</h1>
                        <span className='max-w-130 text-zinc-600'>{item.desc}</span>
                      </div>
                    </div>
                  
                );
              })
            }
          </div>

        </div>

        <Image 
          src={img}
          height={0}
          width={0}
          alt=''
          className='max-w-110 lg:max-w-120 md:scale-100 scale-80 mt-10'
        />
      </div>
    </>
  )
}

export default HowItWork