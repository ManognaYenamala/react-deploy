import { IconLocation, IconMail, IconMapPin, IconUserCircle,IconArrowLeft, IconAt } from '@tabler/icons-react'
import React from 'react'
import Header from './Header'
import { useNavigate } from 'react-router-dom'
import { Button, Textarea, TextInput } from '@mantine/core'
import emailjs from 'emailjs-com';
import { useState } from 'react'

const Contact = () => {

  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendMessages = (e) => {
    e.preventDefault();

    // Template IDs from EmailJS
    const serviceID = 'service_wzz12gb';
    const notifyTemplateID = 'template_iwdxb8o';
    const autoReplyTemplateID = 'template_qxafabk';
    const publicKey = 'JGdkao56lhXcrIjC7';

    // Send to YOU
    emailjs.send(serviceID, notifyTemplateID, {
      from_name: form.name,
      from_email: form.email,
      message: form.message
    }, publicKey)
    .then(() => {
      console.log('Notification sent to you!');
    })
    .catch(err => console.error('Error sending to you:', err));

    // Send Auto-reply to USER
    emailjs.send(serviceID, autoReplyTemplateID, {
      from_name: form.name,
      from_email: form.email,
      message: form.message
    }, publicKey)
    .then(() => {
      alert('Message sent! Check your email.');
      setForm({ name: '', email: '', message: '' });
    })
    .catch(err => console.error('Error sending auto-reply:', err));
  };

  const navigate=useNavigate();
  return (
    <div>
        <Button  color='turq.3' className='h-5 w-7 mb-5 mt-5 ' onClick={()=>navigate('/home')}><IconArrowLeft className='text-black'/></Button>

    <div className='flex flex-col gap-10'>
      
      <div className='text-center mb-7 text-turq-300 text-2xl'>Contact Me</div>
      <div className='flex gap-10'>
        <div className='rounded-xl p-2 w-[50%] flex flex-col  gap-7  '>
          <div className='flex flex-col gap-5'>
            <div className='text-xl text-center text-turq-300 '>Get In Touch</div>
            <div className='text-md text-center'>You can contact me via mail or can simply message from the section to the right.</div>
          </div>
          <div className='rounded-xl ml-16 p-2 flex flex-col gap-3 hover:bg-mine-shaft-900'>
            <div className='flex gap-3 font-bold text-xl'><IconUserCircle className='text-turq-300'/> Name </div>
            <div className='ml-9 text-md text-mine-shaft-500 font-semibold'>Manogna Yenamala</div>
          </div>
          <div className='hover:bg-mine-shaft-900 rounded-xl p-2 ml-16 flex flex-col gap-3'>
            <div className='flex gap-3 font-bold text-xl'>
            <IconMapPin className='text-turq-300'/> Location
            </div>
            <div className='text-md ml-9 text-mine-shaft-500 font-semibold'>Andhrapradesh</div>
          </div>
          <div className='rounded-xl p-2 hover:bg-mine-shaft-900 ml-16 flex flex-col gap-3'>
            <div className='flex gap-3 font-bold text-xl'>
            <IconMail className='text-turq-300'/>Mail
            </div>
            <div className='text-md ml-9 text-mine-shaft-500 font-semibold'>yenamalamanogna@gmail.com</div>
          </div>
        </div>
        
        <div className='p-2 rounded-xl w-[50%] flex flex-col gap-7 hover:border-[0.2px] hover:shadow-[0_0_10px_5px_pink] !shadow-turq-300'>
          <div className='text-turq-300 text-xl text-center'>Message Me</div>
          <div>
          <form className=' flex flex-col gap-7 mr-5' onSubmit={sendMessages}>
              <TextInput withAsterisk label="Name" placeholder='Enter your name' name="name"
        value={form.name}
        onChange={handleChange} className=''/>
              <TextInput
              name="email"
              value={form.email}
              onChange={handleChange}
              withAsterisk rightSection={<IconAt size={16}/>} label="Email ID" placeholder='Enter your Email'/>
              <Textarea 
                withAsterisk
                label="Message Me"
                minRows={2}
                maxRows={4}
                name="message"
                value={form.message}
                onChange={handleChange}
              />
              <div className='w-[10%]'>
              <Button type='submit'  variant='outline' color='turq.3' >Send</Button>
              </div>
              </form>
              </div>
              
            </div>
        
      </div>
        <div className='p-3 border-t-[3px] rounded-xl border-turq-300 text-black text-center h-10 mb-5 text-2xl text-turq-300'>Thank you for visiting.Happy Coding !!!</div>

    </div>
    </div>
  )
}

export default Contact