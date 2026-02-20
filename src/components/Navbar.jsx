import React from 'react'
import Grid from './Grid'
import CircleCheck from './CircleCheck'
import { Link } from 'react-router-dom'
const Navbar = ({tasks}) => {
  const months = [
    'January', 'February', 'March', 'April',
    'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December'
  ];
  const date=new Date()
  const TodayDate=date.getDate()
  const month=date.getMonth()
  return (
    <div className='flex flex-col  py-3 px-8 text-white gap-12  w-full'>
        <div className='font-medium flex justify-between items-center'>
            
            <Link to='/activity'> <Grid/></Link>
            <div>{TodayDate} {months[month].slice(0,3)}</div>
           <Link to='/completed'> <CircleCheck/></Link>
        </div>
        <div className='flex justify-between w-full items-center'>

      <div className='flex flex-col items-center'>
        <h2 className='text-2xl leading-tight tracking-wide  font-mono'>Today</h2>
        <span className='text-xs '>{tasks.length} Tasks</span>
      </div>
      <div>

     <Link to='/create'> <button className='text-purple-600 py-1 font-mono text-m px-3 bg-white rounded cursor-pointer'>Add New</button></Link>
      </div>
        </div>
    </div>
  )
}

export default Navbar
