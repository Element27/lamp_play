import React from 'react'


export default function Ray({ isOn }) {



  return (
    <div className='w-full flex flex-col items-center justify-center ' >
      {isOn ? (
        <>
          <img src="/l_on.png" alt="" className='size-36' />
          <img src="/ray.png" alt="" className='ray relative -top-20 z-0 w-full ' />
        </>
      ) : (
        <img src="/l_off.png" alt="" className='size-36' />
      )}
    </div>
  )
}
