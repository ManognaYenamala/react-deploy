import React from 'react'
import {ReactTyped}  from 'react-typed'
import {IconBrandGithubFilled, IconBrandLeetcode, IconBrandLinkedin, IconBrandLinkedinFilled, IconCode} from '@tabler/icons-react'

const Left = () => {
  return (
     <div className="ml-5 mt-20 w-[50%]  h-full  px-5 py-10 text-white ">
      <div className='ml-3 flex flex-col gap-3 justify-center'>
        <div className='text-4xl'>Hello, it's me</div>
        <div className='text-6xl text-bold'>Manogna</div>
        <div className='text-turq-300 text-5xl text-shadow-lg shadow-turquoise/50'>I am a Java Developer</div>
        <div className='text-xl'>Go through my portfolio to know more about me....</div>
      </div>
      <div className='ml-3 text-2xl mt-5 flex gap-3 text-turq-300 '>
        <a href='www.linkedin.com/in/manogna-yenamala-283655280' className='transition-transform duration-300 ease-in-out hover:scale-110 hover:-translate-y-2'><IconBrandLinkedinFilled/></a>
        <a href='https://github.com/ManognaYenamala'  className='transition-transform duration-300 ease-in-out hover:scale-110 hover:-translate-y-2'> <IconBrandGithubFilled/></a>
        <a href='https://leetcode.com/u/manogna_yenamala/' className='transition-transform duration-300 ease-in-out hover:scale-110 hover:-translate-y-2'><IconBrandLeetcode/></a>
        <a href='https://www.geeksforgeeks.org/user/manogna_yenamala/' className='transition-transform duration-300 ease-in-out hover:scale-110 hover:-translate-y-2'><IconCode/></a>
      </div>
    </div>
  )
}

export default Left