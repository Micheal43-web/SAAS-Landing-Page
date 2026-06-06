import React from 'react'

function BlueBtn({title}) {
  return (
    <>
      <button className='px-8 hover:-translate-y-1 transition-all cursor-pointer rounded-full text-xs md:text-sm py-3.5 bg-blue-500 text-white'>{title}</button>
    </>
  )
}

export default BlueBtn