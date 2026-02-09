import React from 'react'
import Navbar from './Navbar'
import Center from './Center'

const Home = ({tasks}) => {
  return (
    <div className='bg-purple-500 h-full flex flex-col relative'>
      <Navbar/>
      <Center tasks={tasks} />
    </div>
  )
}

export default Home
