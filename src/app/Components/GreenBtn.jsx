import React from 'react'

function GreenBtn({title}) {
  return (
    <>
      <button className='px-8 rounded-full hover:-translate-y-1 transition-all cursor-pointer text-xs md:text-sm py-3.5 bg-green-500'>{title}</button>
    </>
  )
}

export default GreenBtn