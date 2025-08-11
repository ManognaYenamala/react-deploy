import React from 'react'
import {Carousel} from '@mantine/carousel';
import { IconArrowLeft,IconArrowRight } from '@tabler/icons-react';
import '@mantine/carousel/styles.css';
import { Link, useNavigate } from 'react-router-dom';
import { details } from './ProjectData';
import { Button } from '@mantine/core';

const Projects = () => {
    const navigate=useNavigate();
  return (
    <div className='mt-10 '>
        <Button  variant='outline' className='mb-5' onClick={()=>navigate('/home')}>Back to Home</Button>
        <Carousel
        slideSize="70%"
        height={600}
        slideGap={"lg"}
        controlSize={36}
        emblaOptions={{
            loop: true,
            dragFree: true,
            align: 'center'
        }}
        >
            {details.map((project,index)=>

                    <Carousel.Slide className=''>
                    <Link className='[&>div]:transition-transform [&>div]:duration-300 [&>div]:ease-in-out [&>div:hover]:scale-90 [&>div:hover]:text-turq-300 [&>div:hover]:-translate-y-2'>
                    <div className='  p-3 shadow-[0_0_15px_0_pink] !shadow-turq-400 rounded-lg flex flex-col gap-5  justify-around'>
                        <div className='h-[50%] w-full '>
                            <img className='h-[300px] w-full' src={project.image} alt="" />
                        </div>
                        <div className='flex flex-col gap-3'>
                            <div className='text-3xl text-turq-300 text-center'>{project.name}</div>
                            <div className='text-sm'>{project.info}</div>
                        </div>
                        <div className='flex gap-2 items-center justify-center'>
                            <div>Tools Used:</div>
                            {project.tools.map((tool,index)=>
                            <div className='rounded-xl p-3 border border-turq-300 text-white'>
                                <div className='h-full'>{tool}</div>
                            </div>
                            )}
                        </div>
                    </div>
                    </Link>
                </Carousel.Slide>

            )}
                
                
        </Carousel>
    </div>
  )
}

export default Projects