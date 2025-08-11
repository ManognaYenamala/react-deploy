import React from 'react'
import { edu,exp } from './ProjectData'
import { Divider ,Button} from '@mantine/core'
import { IconArrowLeft } from '@tabler/icons-react'
import { useNavigate } from 'react-router-dom'
const Achievements = () => {
  const navigate=useNavigate();
  return (
    <div>
        <Button color='turq.3' className='mb-5 mt-5 ' onClick={()=>navigate('/home')}><IconArrowLeft className='text-black'/></Button>
      
      <div className='mt-10 flex gap-5'>
        <div className='w-[40%] flex flex-col gap-6'>
          <div className='text-2xl font-semibold text-turq-300 text-center'>My Education</div>
          <div className='p-3 rounded-xl  ml-10  flex flex-col gap-10 '>
            {edu.map((edu,index)=>
              <div className='rounded-xl p-3 shadow-[0_0_15px_2px_pink] !shadow-turq-400 flex flex-col gap-3'>
                  <div className='text-sm font-semibold'>{edu.year}</div>
                  <div className='text-xl font-semibold'>{edu.education}</div>
                  <div className='text-md font-bold'>{edu.uni}</div>
                  <div className='text-xl'>CGPA : {edu.cgpa}</div>
                  <Divider orientation='horizontal' size={"xs"}/>
              </div>
              )}
          </div>
        </div>
        <div className='w-[10%] flex flex-col gap-2'>
              <div className='rounded-full w-3 h-3 bg-turq-300'></div>
              <Divider orientation='vertical'/>
              
        </div>


        <div className='w-[40%] flex flex-col gap-6'>
          <div className='text-2xl font-semibold text-turq-300 text-center'>My Experience</div>
          <div className='mr-10 flex flex-col gap-10 rounded-xl p-3 '>
            {exp.map((exp,index)=>
            <div className=' rounded-xl p-3 shadow-[0_0_15px_2px_pink] !shadow-turq-400 flex flex-col gap-3'>
                <div className='text-sm font-semibold'>{exp.year}</div>
                <div className='text-xl font-semibold'>{exp.company}</div>
                <div className='text-md font-bold'>{exp.role}</div>
                <Divider/>
                <div className='text-sm'>{exp.info}</div>
            </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Achievements