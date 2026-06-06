import React from 'react'

function AppBtn({title,img}) {
  return (
    <button className='px-8 flex items-center gap-5 rounded-full scale-80 md:scale-100 text-black bg-white text-sm py-1.5 '>
      <img 
        src={img}
        className='max-w-7'
      />
      <div className='flex flex-col items-start '>
        <span className='text-xs'>GET IT ON</span>
        <span className='text-lg font-bold'>{title}</span>
      </div>
    </button>
  )
}

export default AppBtn