import React from 'react'

function BlackBtn({title}) {
  return (
    <>
      <button className='px-8 rounded-full hover:-translate-y-1 transition-all cursor-pointer text-white text-sm py-3.5 bg-black'>{title}</button>
    </>
  )
}

export default BlackBtn