import React, { Children } from 'react'

const CardLayout = ( {children}) => {
  return (
    <div className='border rounded-2xl '>
       
        <div className=' border rounded-2xl shadow-2xl w-60 h-96 m-10'>

<div className='flex justify-round'>
    <span className='w-6 h-6 block rounded-full bg-red-900'></span>
        <span className='w-6 h-6 block rounded-full bg-red-900'></span>
    <span className='w-6 h-6 block rounded-full bg-red-900'></span>
    <span className='w-6 h-6 block rounded-full bg-red-900'></span>


</div>
        </div>
      
    </div>
  )
}

export default CardLayout
