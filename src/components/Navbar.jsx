import React from 'react'
import Grid from './Grid'
import CircleCheck from './CircleCheck'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='flex flex-col  py-3 px-8 text-white gap-12  w-full'>
        <div className='font-medium flex justify-between items-center'>
            
            <Link to='/activity'> <Grid/></Link>
            <div>5 Feb</div>
            <CircleCheck/>
        </div>
        <div className='flex justify-between w-full items-center'>

      <div className='flex flex-col items-center'>
        <h2 className='text-2xl leading-tight tracking-wide  font-mono'>Today</h2>
        <span className='text-xs '>6 Tasks</span>
      </div>
      <div>

     <Link to='/create'> <button className='text-purple-600 py-1 font-mono text-m px-3 bg-white rounded cursor-pointer'>Add New</button></Link>
      </div>
        </div>
    </div>
  )
}

export default Navbar
