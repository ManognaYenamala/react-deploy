import React from 'react'
import Header from './Header'
import Left from './Left'
import Right from './Right'
import Body from './Body'

const HomePage = () => {
  return (
    <div className='flex flex-col gap-5'>
      <Header/>
      <Body/>
    </div>
  )
}

export default HomePage