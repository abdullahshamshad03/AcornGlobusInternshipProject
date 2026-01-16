import React from 'react'
import Toggle from './Toggle'
import Image from 'next/image'

const Timeframe = () => {
  return (
    <div className='flex justify-between items-center mx-3 '>
        <div className='text-4xl text-gray-300 font-semibold my-2 '>
            New report 
        </div>
        <div className='flex justify-center items-center gap-4 '>
            <div className='flex justify-center gap-1 items-center '>
                <Toggle />
                <span className='text-black text-md'>Timeframe</span>
            </div>

            <div className='flex justify-center items-center bg-gray-100 p-2 rounded-4xl '>
                <span className='text-black text-sm'>
                Sep 1 - Nov 30, 2023
                </span>
                <Image src="/down.svg" alt='down_arrow' height={13} width={13} />
            </div>
        </div>
    </div>
  )
}

export default Timeframe