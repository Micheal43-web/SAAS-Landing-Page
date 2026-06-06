import Image from 'next/image'
import React from 'react'
import Trustes from "./../../../public/trustedImg.png"


function TrustedSec() {
  return (
    <>
      <div className='flex flex-col items-center mx-5 gap-8'>
        <span className='text-center font-semibold text-lg'>Trusted by Over 5,500+ Industry Leaders</span>
        <Image
          src={Trustes}
          width={0}
          height={0}
          alt=''
          className='max-w-full'
        />
      </div>
    </>
  )
}

export default TrustedSec