import React from 'react'
import CircleCheck from './CircleCheck'
import CenterTop from './CenterTop'
import ReturnArrow from './ReturnArrow'
import ActivityHeader from './ActivityHeader'
import ActivityList from './ActivityList'
import PlusIcon from './PlusIcon'
const Activity = () => {
  return (
    <div className='flex flex-col relative bg-white py-2 px-5 text-black gap-4 h-screen overflow-hidden  w-full'>

    <div className='font-medium  flex justify-between items-center'>
            
            <ReturnArrow/>
            <h2 className='text-xl'>Activity</h2>
            <CircleCheck/>
        </div>
        <div className='flex flex-col gap-4 py-3  items-center bg-white text-black h-full '>
        <CenterTop/>
        <ActivityHeader/>
        <ActivityList/>
        </div>
        <PlusIcon/>
    </div>
  )
}

export default Activity
