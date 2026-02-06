import React from 'react'
import LightBulb from './LightBulb'
import ExpandArrow from './ExpandArrow'
import ActivityDesc from './ActivityDesc'
import ActivityData from '../activityData'
const ActivityList = () => {
  return (
    <div className='flex flex-col gap-3 w-full  overflow-auto'>
        {ActivityData.map(elem=>(
      <div key={elem.id} className='flex justify-between bg-gray-300 py-5 px-4 items-center rounded-xl'>
            
        <div className='flex gap-4 items-center'>
        <elem.svg />
        <ActivityDesc heading={elem.heading} tasks={elem.tasks}/> 
        </div>
        <ExpandArrow/>
      </div>
        ))}
    </div>
  )
}

export default ActivityList
