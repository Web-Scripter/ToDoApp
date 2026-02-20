import React from 'react'

import ExpandArrow from './ExpandArrow'
import ActivityDesc from './ActivityDesc'
import ActivityData from '../activityData'
import { Link } from 'react-router-dom'
const ActivityList = ({setSelectedActivity,selectedActivity,handleDescDisplay}) => {
  
  return (
    <div className='flex flex-col gap-3 w-full  overflow-auto'>
        {ActivityData.map((elem,idx)=>(
     <Link key={idx} to='/descPage' >
     <div  key={elem.id} onClick={()=>handleDescDisplay(elem)}  className='cursor-pointer flex justify-between bg-gray-200 py-5 px-4 items-center rounded-xl'>
            
        <div className='flex gap-4 items-center'>
        <elem.svg />
        <ActivityDesc heading={elem.heading} tasks={elem.tasks}/> 
        </div>
        <ExpandArrow/>
      </div></Link>
        ))}
    </div>
  )
}

export default ActivityList
