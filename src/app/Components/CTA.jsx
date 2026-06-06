import React from 'react'
import pattern from "./../../../public/BG.png"
import Image from 'next/image'
import AppBtn from './AppBtn'



function CTA() {
  return (
    <>
      <div className='cta flex flex-col items-center gap-5 bg-black mx-4 lg:mx-25 rounded-[50px] p-13 md:p-20 mt-25'>
        
        <h1 className='text-white text-3xl md:text-5xl font-bold text-center max-w-190 leading-10 md:leading-17'>
          Download Our App Free and Enjoy Exclusive Features!
        </h1>
        <span className='max-w-160 text-center text-sm text-zinc-300'>
          Enjoy seamless navigation, exclusive content, and persolnalized experience right at your fingertips.
           Don't miss out on this opportunity to enhance your daily routine with our user-friendly, free mobile app.
        </span>

        <div className='hidden md:flex items-center gap-5 mt-10'>
          <AppBtn title={"Google Play"} img={"https://img.icons8.com/?size=48&id=rZwnRdJyYqRi&format=png"}/>
          <AppBtn title={"App Store"} img={"https://img.icons8.com/?size=50&id=30840&format=png"}/>
        </div>
      </div>
    </>
  )
}

export default CTA