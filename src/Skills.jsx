import React from 'react'
import { useNavigate } from 'react-router-dom'
import { backend, databases, frontend, lang, tools ,ide} from './ProjectData';
import { Button } from '@mantine/core';

const Skills = () => {
    const navigate=useNavigate();
  return (
    <div className=''>
        <Button   variant='outline' className='mb-5 mt-5' onClick={()=>navigate('/home')}>Back to Home</Button>
        
        
        <div className='ml-[10%] mb-5 w-[80%] flex flex-col gap-16'>
            <div className='flex items-center  gap-10'>
                <div  className='bg-black rounded-xl p-3  border-r-[3px] border-t-[3px] !border-turq-300 w-[50%] text-white text-xl mb-3'>Front End Technologies:</div>
                <div className='ml-[15%] flex justify-center bg-gray rounded-xl  items-center gap-14'>
                {frontend.map((front,index)=>
                <div className='rounded-xl flex flex-col gap-2  hover:bg-black   p-3'>
                    <img className='h-20 w-full' src={`${front}.png`} alt={front} />
                    <div>{front}</div>
                </div>
                )}
                </div>
            </div>
            <div className='flex items-center gap-10'>
                <div  className='w-fit bg-black rounded-xl p-3  border-r-[3px] border-t-[3px] !border-turq-300 w-[50%] text-white text-xl mb-3'>Backend End Technologies:</div>
                <div className='ml-[15%] flex justify-center items-center gap-14'>
                {backend.map((front,index)=>
                <div className='flex flex-col gap-2 bg-gray rounded-xl hover:bg-black p-3'>
                    <img className='h-20 w-full' src={`${front}.png`} alt={front} />
                    <div>{front}</div>
                </div>
                )}
                </div>
            </div>
            <div className='flex items-center  gap-10'>
                <div  className='w-fit bg-black rounded-xl p-3  border-r-[3px] border-t-[3px] !border-turq-300 w-[50%] text-white text-xl mb-3'>Programming Languages:</div>
                <div className=' ml-[15%] flex justify-center  items-center gap-14'>
                {lang.map((front,index)=>
                <div className='flex flex-col gap-2 bg-gray rounded-xl hover:bg-black p-3'>
                    <img className='h-20 w-full' src={`${front}.png`} alt={front} />
                    <div>{front}</div>
                </div>
                )}
                </div>
            </div>
            <div className='flex items-center gap-10'>
                <div className='w-fit bg-black rounded-xl p-3  border-r-[3px] border-t-[3px] !border-turq-300 w-[50%] text-white text-xl mb-3'>Databases:</div>
                <div className='ml-[15%] flex justify-center  items-center gap-14'>
                {databases.map((front,index)=>
                <div className='flex flex-col gap-2 bg-gray rounded-xl hover:bg-black p-3'>
                    <img className='h-20 w-full' src={`${front}.png`} alt={front} />
                    <div>{front}</div>
                </div>
                )}
                </div>
            </div>
            <div className='flex items-center gap-10'>
                <div  className='w-fit bg-black rounded-xl p-3  border-r-[3px] border-t-[3px] !border-turq-300 w-[50%] text-white text-xl mb-3'>Tools:</div>
                <div className='ml-[15%] flex justify-center  items-center gap-14'>
                {tools.map((front,index)=>
                <div className='flex flex-col gap-2 bg-gray rounded-xl hover:bg-black p-3'>
                    <img className='h-20 w-full' src={`${front}.png`} alt={front} />
                    <div>{front}</div>
                </div>
                )}
                </div>
            </div>
            <div className='flex items-center gap-10'>
                <div className='w-fit bg-black rounded-xl p-3  border-r-[3px] border-t-[3px] !border-turq-300 w-[50%] text-white text-xl mb-3'>IDE:</div>
                <div className='ml-[15%] flex justify-center items-center gap-14'>
                {ide.map((front,index)=>
                <div className='flex flex-col gap-2 bg-gray rounded-xl hover:bg-black p-3'>
                    <img className='h-20 w-full' src={`${front}.png`} alt={front} />
                    <div>{front}</div>
                </div>
                )}
                </div>
            </div>
            
        </div>

       
    </div>
  )
}

export default Skills