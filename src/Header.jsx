import React from 'react'
import NavLinks from './Navlinks'

const Header = () => {
  return (
    <div  className='mt-9 w-full text-2xl !flex !justify-around items-center text-poppins '>
        <div className='text-center w-[30%] text-turq-300 text-4xl'>Portfolio</div>
        <div className='w-[70%]'><NavLinks/></div>
    </div>
  )
}

export default Header